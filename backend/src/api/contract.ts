import type { RequestHandler } from 'express';
import { z } from 'zod';
import type { Endpoint } from './schemas.js';
import { logger } from '../logger.js';
import { AppError } from '../lib/errors.js';
export function createContractMiddleware(endpoints: Endpoint[]): RequestHandler {
  const empty = z.object({}).strict();
  const matcher = (path: string) =>
    new RegExp('^' + path.replace(/:[A-Za-z][A-Za-z0-9_]*/g, '[^/]+') + '/?$');
  const routes = endpoints.map((endpoint) => ({ ...endpoint, matcher: matcher(endpoint.path) }));
  return (req, res, next) => {
    const endpoint = routes.find(
      (item) => item.method === req.method.toLowerCase() && item.matcher.test(req.path),
    );
    if (!endpoint) {
      next();
      return;
    }
    res.locals.routeName = endpoint.method.toUpperCase() + ' ' + endpoint.path;
    (endpoint.query ?? empty).parse(req.query);
    if (endpoint.body) endpoint.body.parse(req.body);
    endpoint.headers?.parse(req.headers);
    const json = res.json.bind(res);
    res.json = (body: unknown) => {
      if (res.statusCode < 400 && endpoint.response) {
        const parsed = endpoint.response.safeParse(body);
        if (!parsed.success) {
          logger.error(
            { path: req.path, issues: parsed.error.issues },
            'Response contract violation',
          );
          throw new AppError(500, 'RESPONSE_SCHEMA_ERROR', 'Unexpected response from the server.');
        }
        return json(parsed.data);
      }
      return json(body);
    };
    next();
  };
}
