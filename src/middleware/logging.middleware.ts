import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl } = req;
    const userAgent = req.get('User-Agent') || '';
    const start = Date.now();

    res.on('finish', () => {
      const { statusCode } = res;
      const contentLength = res.get('Content-Length');
      const duration = Date.now() - start;

      // Log operations sensibles (POST, PUT, DELETE)
      if (['POST', 'PUT', 'DELETE'].includes(method)) {
        console.log(
          `[${new Date().toISOString()}] ${method} ${originalUrl} ${statusCode} ${contentLength} - ${userAgent} - ${duration}ms`
        );
      }
    });

    next();
  }
}