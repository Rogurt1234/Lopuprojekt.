import type { RequestHandler } from 'express';
import { z } from 'zod';
import type { Endpoint } from './schemas.js';
import { logger } from '../logger.js';
import { errorResponseSchema } from './error-types.js';
import { CursorInputError } from '../lib/cursor-error.js';
import {
  canonicalErrorSchema,
  canonicalResponse,
  CANONICAL_JSON,
  supportsCanonical,
  wantsCanonical,
} from './conventions/representation.js';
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
    const canonical = supportsCanonical(endpoint) && wantsCanonical(req);
    if (supportsCanonical(endpoint)) res.vary('Accept');
    (endpoint.query ?? empty).parse(req.query);
    if (endpoint.body) endpoint.body.parse(req.body);
    endpoint.headers?.parse(req.headers);
    const json = res.json.bind(res);
    res.json = (body: unknown) => {
      const schema =
        res.statusCode >= 400
          ? wantsCanonical(req)
            ? canonicalErrorSchema
            : errorResponseSchema
          : endpoint.response;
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
        if (canonical && res.statusCode < 400) {
          try {
            const converted = canonicalResponse(endpoint, parsed.data, req, res);
            res.type(CANONICAL_JSON);
            return json(converted);
          } catch (error) {
            if (error instanceof CursorInputError) {
              res.status(error.status).type(CANONICAL_JSON);
              return json({ error: { code: error.code, message: error.message } });
            }
            logger.error({ path: req.path, err: error }, 'Canonical response contract violation');
            res.status(500);
            return json({
              error: {
                code: 'RESPONSE_SCHEMA_ERROR',
                message: 'Unexpected response from the server.',
              },
            });
          }
        }
        return json(parsed.data);
      }
      return json(body);
    };
    next();
  };
}
