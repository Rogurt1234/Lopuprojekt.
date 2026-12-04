import type { RequestHandler } from 'express';
import { z } from 'zod';
import type { Endpoint } from './schemas.js';
import { logger } from '../logger.js';
import { errorResponseSchema } from './error-types.js';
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
      const schema = res.statusCode >= 400 ? errorResponseSchema : endpoint.response;
      if (schema) {
        const parsed = schema.safeParse(body);
        if (!parsed.success) {
          logger.error(
            { path: req.path, issues: parsed.error.issues },
            'Response contract violation',
          );
          res.status(500);
          return json({
            error: {
              code: 'RESPONSE_SCHEMA_ERROR',
              message: 'Unexpected response from the server.',
            },
          });
        }
        return json(parsed.data);
      }
      return json(body);
    };
    next();
  };
}
