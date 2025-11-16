import { registerAs } from '@nestjs/config';
import { Params } from 'nestjs-pino';

export default registerAs(
  'logger',
  (): Params => ({
    pinoHttp: {
      transport:
        process.env.NODE_ENV !== 'production'
          ? {
              target: 'pino-pretty',
              options: {
                colorize: true,
                levelFirst: true,
                translateTime: 'yyyy-mm-dd HH:MM:ss',
                ignore: 'pid,hostname',
                singleLine: false,
                messageFormat: '{req.method} {req.url} - {msg}',
              },
            }
          : undefined,
      level: process.env.LOG_LEVEL || 'info',
      serializers: {
        req: (req) => ({
          id: req.id,
          method: req.method,
          url: req.url,
          query: req.query,
          params: req.params,
          // Only log headers in development
          ...(process.env.NODE_ENV !== 'production' && {
            headers: req.headers,
          }),
        }),
        res: (res) => ({
          statusCode: res.statusCode,
        }),
      },
      // Redact sensitive information
      redact: {
        paths: [
          'req.headers.authorization',
          'req.headers.cookie',
          'req.body.password',
          'req.body.confirmPassword',
          'req.body.oldPassword',
          'req.body.newPassword',
        ],
        remove: true,
      },
      autoLogging: {
        ignore: (req) => {
          // Don't log health check requests
          return req.url === '/api/health' || req.url === '/health';
        },
      },
      customProps: (req, res) => ({
        context: 'HTTP',
      }),
    },
  }),
);
