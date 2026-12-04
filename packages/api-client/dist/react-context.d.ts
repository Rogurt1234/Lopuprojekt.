import { type ReactNode } from 'react';
import type { HommikClient } from './client.js';
export declare function HommikProvider({ client, children, }: {
    client: HommikClient;
    children?: ReactNode;
}): import("react").FunctionComponentElement<import("react").ProviderProps<HommikClient | null>>;
export declare function useHommikClient(): HommikClient;
