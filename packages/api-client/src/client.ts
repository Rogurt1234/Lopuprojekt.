import createFetchClient, { type Client } from 'openapi-fetch';
import type { paths } from './schema.generated.js';

export class HommikApiError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly status = 0,
    public readonly retryAfter?: number,
    public readonly requestId?: string,
  ) {
    super(message);
    this.name = 'HommikApiError';
  }
}
type Result = { response: Response; data?: unknown; error?: unknown };
type Success<T> = T extends { error?: never; data: infer Data } ? Data : never;
export type Operation = {
  id: string;
  method: string;
  path: string;
  stream?: boolean;
};
export type ClientOptions = {
  baseUrl?: string;
  fetch?: (request: Request) => Promise<Response>;
  headers?: HeadersInit;
  timeoutMs?: number;
};
const record = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);
function retryAfter(response: Response) {
  const raw = response.headers.get('retry-after');
  if (!raw) return undefined;
  const seconds = Number(raw),
    value = Number.isFinite(seconds) ? seconds : (Date.parse(raw) - Date.now()) / 1000;
  return Number.isFinite(value) ? Math.max(0, Math.ceil(value)) : undefined;
}
function failure(response: Response, body: unknown) {
  const error = record(body) && record(body.error) ? body.error : null;
  return new HommikApiError(
    typeof error?.code === 'string' ? error.code : 'HTTP_ERROR',
    typeof error?.message === 'string' ? error.message : `Request failed (${response.status}).`,
    response.status,
    typeof error?.retryAfter === 'number' && error.retryAfter >= 0
      ? error.retryAfter
      : retryAfter(response),
    response.headers.get('x-request-id') ?? undefined,
  );
}
function stable(value: unknown): string {
  if (value instanceof Headers) return stable(Object.fromEntries(value));
  if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
  if (record(value))
    return (
      '{' +
      Object.keys(value)
        .sort()
        .filter((key) => key !== 'signal' && value[key] !== undefined)
        .map((key) => JSON.stringify(key) + ':' + stable(value[key]))
        .join(',') +
      '}'
    );
  return JSON.stringify(value) ?? 'null';
}
export const requestSignal = (scope: AbortSignal, caller?: AbortSignal | null) =>
  caller ? AbortSignal.any([scope, caller]) : scope;

export class HommikClient {
  readonly id = crypto.randomUUID();
  readonly baseUrl: string;
  private revision = 0;
  private controller = new AbortController();
  private readonly listeners = new Set<() => void>();
  private readonly identities = new Map<string, string>();
  private rejected = false;
  private transport: Client<paths>;
  constructor(private readonly options: ClientOptions = {}) {
    this.baseUrl = (options.baseUrl ?? '').replace(/\/$/, '');
    this.transport = this.makeTransport(options.headers);
  }
  private makeTransport(headers?: HeadersInit) {
    return createFetchClient<paths>({
      baseUrl: this.baseUrl,
      credentials: 'include',
      headers: new Headers(headers),
      fetch: this.options.fetch,
    });
  }
  get raw() {
    return this.transport;
  }
  getSnapshot = () => this.id + ':' + this.revision;
  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  changeAuthentication(headers?: HeadersInit) {
    this.transport = this.makeTransport(headers);
    this.rotateScope();
  }
  rotateScope(rejected = false) {
    this.revision++;
    this.rejected = rejected;
    const previous = this.controller;
    this.controller = new AbortController();
    this.identities.clear();
    previous.abort(new HommikApiError('CONTEXT_CHANGED', 'Authentication context changed.'));
    for (const listener of this.listeners) listener();
  }
  queryKey(operationId: string, request: unknown) {
    const key = stable(request ?? {});
    let identity = this.identities.get(key);
    if (!identity) {
      if (this.identities.size >= 1000)
        this.identities.delete(this.identities.keys().next().value!);
      identity = crypto.randomUUID();
      this.identities.set(key, identity);
    }
    return [this.id, this.getSnapshot(), operationId, identity] as const;
  }
  async execute<T extends Result>(
    call: (signal: AbortSignal) => Promise<T>,
    operation: Operation,
    callerSignal?: AbortSignal | null,
  ): Promise<Success<T>> {
    const revision = this.revision,
      signal = operation.stream
        ? requestSignal(this.controller.signal, callerSignal)
        : AbortSignal.any([
            this.controller.signal,
            AbortSignal.timeout(this.options.timeoutMs ?? 12000),
            ...(callerSignal ? [callerSignal] : []),
          ]);
    let result: T;
    try {
      result = await call(signal);
    } catch (error) {
      if (revision !== this.revision)
        throw new HommikApiError('CONTEXT_CHANGED', 'Authentication context changed.');
      if (error instanceof HommikApiError) throw error;
      if (error instanceof SyntaxError)
        throw new HommikApiError('INVALID_RESPONSE', 'The API returned an invalid response.');
      throw new HommikApiError(
        signal.aborted ? 'REQUEST_ABORTED' : 'NETWORK_ERROR',
        signal.aborted ? 'Request was cancelled or timed out.' : 'The API could not be reached.',
      );
    }
    if (revision !== this.revision)
      throw new HommikApiError('CONTEXT_CHANGED', 'Authentication context changed.');
    if (signal.aborted)
      throw new HommikApiError('REQUEST_ABORTED', 'Request was cancelled or timed out.');
    const boundary =
      (operation.method === 'post' &&
        [
          '/api/v1/auth/login',
          '/api/v1/auth/register',
          '/api/v1/auth/logout',
          '/api/v1/auth/reset',
        ].includes(operation.path)) ||
      (operation.method === 'delete' && operation.path === '/api/v1/me');
    if (!result.response.ok) {
      if (result.response.status === 401 && !boundary && !this.rejected) this.rotateScope(true);
      throw failure(result.response, result.error);
    }
    if (boundary) this.rotateScope();
    return result.data as Success<T>;
  }
}
export const createHommikClient = (options?: ClientOptions) => new HommikClient(options);
