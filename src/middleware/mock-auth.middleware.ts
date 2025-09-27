import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

// Extender la interfaz Request para incluir user
declare global {
  namespace Express {
    interface Request {
      user?: { id: string };
    }
  }
}

@Injectable()
export class MockAuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Simular usuario autenticado con un ID fijo para pruebas
    // Cambia este ID por uno existente en tu base de datos
    req.user = { id: '550e8400-e29b-41d4-a716-446655440000' }; // UUID de ejemplo

    // Para emular usuario no autenticado, comenta la línea anterior:
    // req.user = undefined;

    next();
  }
}