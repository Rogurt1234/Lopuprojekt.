export function readDemoParent(backendRoot: string): NodeJS.ProcessEnv;
export function assertDemoDatabase(environment: NodeJS.ProcessEnv, backendRoot?: string): void;
export function createDemoEnvironment(
  parent: NodeJS.ProcessEnv,
  backendRoot: string,
): Promise<NodeJS.ProcessEnv>;
