import pino from 'pino-http';

const pinoConfig =
  process.env.NODE_ENV === 'production'
    ? { level: 'info' }
    : {
        level: 'info',
        transport: {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'HH:MM:ss',
            ignore: 'pid,hostname',
            messageFormat:
              '{req.method} {req.url} {res.statusCode} - {responseTime}ms',
            hideObject: true,
          },
        },
      };

export const logger = pino(pinoConfig);
