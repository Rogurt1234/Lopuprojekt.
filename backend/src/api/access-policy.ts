export function publicDataPath(path: string) {
  return (
    /^\/health(?:\/|$)/.test(path) ||
    path.startsWith('/auth/') ||
    ['/public/intro', '/devices/register', '/devices/pairing-code'].includes(path) ||
    /^\/s\/[^/]+\/?$/.test(path)
  );
}
