import createFetchClient from 'openapi-fetch';
export class HommikApiError extends Error {
    code;
    status;
    retryAfter;
    requestId;
    constructor(code, message, status = 0, retryAfter, requestId) {
        super(message);
        this.code = code;
        this.status = status;
        this.retryAfter = retryAfter;
        this.requestId = requestId;
        this.name = 'HommikApiError';
    }
}
const record = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
function retryAfter(response) {
    const raw = response.headers.get('retry-after');
    if (!raw)
        return undefined;
    const seconds = Number(raw), value = Number.isFinite(seconds) ? seconds : (Date.parse(raw) - Date.now()) / 1000;
    return Number.isFinite(value) ? Math.max(0, Math.ceil(value)) : undefined;
}
function failure(response, body) {
    const error = record(body) && record(body.error) ? body.error : null;
    return new HommikApiError(typeof error?.code === 'string' ? error.code : 'HTTP_ERROR', typeof error?.message === 'string' ? error.message : `Request failed (${response.status}).`, response.status, typeof error?.retryAfter === 'number' && error.retryAfter >= 0
        ? error.retryAfter
        : retryAfter(response), response.headers.get('x-request-id') ?? undefined);
}
function stable(value) {
    if (value instanceof Headers)
        return stable(Object.fromEntries(value));
    if (Array.isArray(value))
        return '[' + value.map(stable).join(',') + ']';
    if (record(value))
        return ('{' +
            Object.keys(value)
                .sort()
                .filter((key) => key !== 'signal' && value[key] !== undefined)
                .map((key) => JSON.stringify(key) + ':' + stable(value[key]))
                .join(',') +
            '}');
    return JSON.stringify(value) ?? 'null';
}
export const requestSignal = (scope, caller) => caller ? AbortSignal.any([scope, caller]) : scope;
export class HommikClient {
    options;
    id = crypto.randomUUID();
    baseUrl;
    revision = 0;
    controller = new AbortController();
    listeners = new Set();
    identities = new Map();
    rejected = false;
    transport;
    constructor(options = {}) {
        this.options = options;
        this.baseUrl = (options.baseUrl ?? '').replace(/\/$/, '');
        this.transport = this.makeTransport(options.headers);
    }
    makeTransport(headers) {
        return createFetchClient({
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
    subscribe = (listener) => {
        this.listeners.add(listener);
        return () => {
            this.listeners.delete(listener);
        };
    };
    changeAuthentication(headers) {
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
        for (const listener of this.listeners)
            listener();
    }
    queryKey(operationId, request) {
        const key = stable(request ?? {});
        let identity = this.identities.get(key);
        if (!identity) {
            if (this.identities.size >= 1000)
                this.identities.delete(this.identities.keys().next().value);
            identity = crypto.randomUUID();
            this.identities.set(key, identity);
        }
        return [this.id, this.getSnapshot(), operationId, identity];
    }
    async execute(call, operation, callerSignal) {
        const revision = this.revision, signal = operation.stream
            ? requestSignal(this.controller.signal, callerSignal)
            : AbortSignal.any([
                this.controller.signal,
                AbortSignal.timeout(this.options.timeoutMs ?? 12000),
                ...(callerSignal ? [callerSignal] : []),
            ]);
        let result;
        try {
            result = await call(signal);
        }
        catch (error) {
            if (revision !== this.revision)
                throw new HommikApiError('CONTEXT_CHANGED', 'Authentication context changed.');
            if (error instanceof HommikApiError)
                throw error;
            if (error instanceof SyntaxError)
                throw new HommikApiError('INVALID_RESPONSE', 'The API returned an invalid response.');
            throw new HommikApiError(signal.aborted ? 'REQUEST_ABORTED' : 'NETWORK_ERROR', signal.aborted ? 'Request was cancelled or timed out.' : 'The API could not be reached.');
        }
        if (revision !== this.revision)
            throw new HommikApiError('CONTEXT_CHANGED', 'Authentication context changed.');
        if (signal.aborted)
            throw new HommikApiError('REQUEST_ABORTED', 'Request was cancelled or timed out.');
        const boundary = (operation.method === 'post' &&
            [
                '/api/v1/auth/login',
                '/api/v1/auth/register',
                '/api/v1/auth/logout',
                '/api/v1/auth/reset',
            ].includes(operation.path)) ||
            (operation.method === 'delete' && operation.path === '/api/v1/me');
        if (!result.response.ok) {
            if (result.response.status === 401 && !boundary && !this.rejected)
                this.rotateScope(true);
            throw failure(result.response, result.error);
        }
        if (boundary)
            this.rotateScope();
        return result.data;
    }
}
export const createHommikClient = (options) => new HommikClient(options);
