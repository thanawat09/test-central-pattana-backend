import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('Start...');
    // const controller = context.getClass(); //คืนค่า controller class ที่ถูกเรียกใช้
    // const handler = context.getHandler(); // คืนค่า method ใน controller ที่ถูกเรียกใช้

    // // ใช้เมื่อคุณทำงานกับ HTTP (เช่น REST API) คืน object ที่ใช้เข้าถึง req, res, และ next
    // const request = context.switchToHttp().getRequest();
    // const response = context.switchToHttp().getResponse();

    // const data = context.switchToRpc().getData(); //ใช้กับ microservices RPC
    // const client = context.switchToWs().getClient(); // ใช้กับ WebSocket
    // const type = context.getType(); //บอกว่าคอนเท็กซ์เป็นชนิดอะไร: 'http' | 'rpc' | 'ws'

    const now = Date.now();
    return next
      .handle()
      .pipe(tap(() => console.log(`End... ${Date.now() - now}ms`)));
  }
}
