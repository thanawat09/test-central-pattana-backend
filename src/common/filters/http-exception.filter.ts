import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { HttpResponse } from 'src/common/interfaces/http-response.interface';


@Catch()
export class HttpExceptionFilter implements ExceptionFilter {

  async catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let statusCode: HttpStatus;
    let message: string;
    let error: string;

    if (exception instanceof HttpException) {
      // กรณีที่เป็น NestJS HttpException (เช่น BadRequestException, NotFoundException)
      statusCode = exception.getStatus();
      // บาง HttpException อาจจะ return object ที่มี message อยู่ข้างใน
      message = exception.message;
      error = exception.name;
    } else if (exception instanceof Error) {
      // กรณีที่เป็น JavaScript Error ทั่วไป (เช่น Error, TypeError, ReferenceError)
      statusCode = HttpStatus.INTERNAL_SERVER_ERROR; // กำหนดเป็น 500
      message = exception.message || 'Internal Server Error';
      error = exception.name;
    } else {
      // กรณีเป็นข้อยกเว้นประเภทอื่น ๆ ที่ไม่รู้จัก (เช่น string, number หรือ object ทั่วไป)
      statusCode = HttpStatus.INTERNAL_SERVER_ERROR; // กำหนดเป็น 500
      message = 'An unexpected error occurred.';
      error = 'UnknownError';
    }

    const httpResponse: HttpResponse<unknown> = {
      message,
      error,
    };

    response.status(statusCode).json(httpResponse);

  }
}
