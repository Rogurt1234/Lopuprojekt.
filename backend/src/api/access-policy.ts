export function publicDataPath(path: string) {
  return (
    /^\/health(?:\/|$)/.test(path) ||
    path.startsWith('/auth/') ||
    ['/public/intro', '/devices/register', '/devices/pairing-code', '/time'].includes(path) ||
    (path !== '/setup/claim' && /^\/setup\/[^/]+\/?$/.test(path)) ||
    ['/map/estonia', '/map/estonia.pmtiles'].includes(path) ||
    /^\/(?:r\/[^/]+|remote\/[^/]+(?:\/(?:profile|undo|geo\/search))?)\/?$/.test(path) ||
    /^\/s\/[^/]+\/?$/.test(path)
  );
}
