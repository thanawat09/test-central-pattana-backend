import { Injectable, NestMiddleware } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { NextFunction, Request, Response } from 'express';

export interface JwtPayload {
  sub: string;
}

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService) { }
  async use(req: Request, res: Response, next: NextFunction) {
    // console.log('LoggerMiddleware');
    const [type, token] = req.headers.authorization?.split(' ') ?? [];
    if (type === 'Bearer' && !!token) {
      const { sub } = this.jwtService.decode<JwtPayload>(token);
      req.userId = sub;
    }

    next();
  }
}
