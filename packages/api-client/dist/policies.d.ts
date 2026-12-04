import { HommikApiError } from './client.js';
export declare function queryPolicy(path: string): {
    staleTime: number;
    refetchInterval: number;
} | {
    staleTime: number;
    refetchInterval: false;
};
export declare function queryRetry(attempt: number, error: HommikApiError): boolean;
export declare const queryRetryDelay: (attempt: number, error: HommikApiError) => number;
