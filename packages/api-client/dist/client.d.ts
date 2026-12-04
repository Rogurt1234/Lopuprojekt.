import { type Client } from 'openapi-fetch';
import type { paths } from './schema.generated.js';
export declare class HommikApiError extends Error {
    readonly code: string;
    readonly status: number;
    readonly retryAfter?: number | undefined;
    readonly requestId?: string | undefined;
    constructor(code: string, message: string, status?: number, retryAfter?: number | undefined, requestId?: string | undefined);
}
type Result = {
    response: Response;
    data?: unknown;
    error?: unknown;
};
type Success<T> = T extends {
    error?: never;
    data: infer Data;
} ? Data : never;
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
export declare const requestSignal: (scope: AbortSignal, caller?: AbortSignal | null) => AbortSignal;
export declare class HommikClient {
    private readonly options;
    readonly id: `${string}-${string}-${string}-${string}-${string}`;
    readonly baseUrl: string;
    private revision;
    private controller;
    private readonly listeners;
    private readonly identities;
    private rejected;
    private transport;
    constructor(options?: ClientOptions);
    private makeTransport;
    get raw(): Client<paths, `${string}/${string}`>;
    getSnapshot: () => string;
    subscribe: (listener: () => void) => () => void;
    changeAuthentication(headers?: HeadersInit): void;
    rotateScope(rejected?: boolean): void;
    queryKey(operationId: string, request: unknown): readonly [`${string}-${string}-${string}-${string}-${string}`, string, string, string];
    execute<T extends Result>(call: (signal: AbortSignal) => Promise<T>, operation: Operation, callerSignal?: AbortSignal | null): Promise<Success<T>>;
}
export declare const createHommikClient: (options?: ClientOptions) => HommikClient;
export {};
