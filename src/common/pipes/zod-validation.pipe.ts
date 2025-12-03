import {
  BadRequestException,
  PipeTransform,
} from '@nestjs/common';
import { ZodError, ZodSchema } from 'zod'; // <<< Import ZodError ด้วย

export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodSchema) { }

  transform(value: unknown) {
    try {
      const parsedValue = this.schema.parse(value) as unknown;
      return parsedValue;
    } catch (error) {
      // <<< ตรวจสอบว่าเป็น ZodError หรือไม่
      if (error instanceof ZodError) {
        // <<< ปรับปรุงการสร้างข้อความผิดพลาดตรงนี้
        const errors = error.issues.map((issue) => {
          const path = issue.path.join('.');
          return path ? `${path}: ${issue.message}` : issue.message;
        });
        throw new BadRequestException(
          `Validation failed: ${errors.join(', ')}`,
        );
      }
      // ถ้าไม่ใช่ ZodError ให้โยน BadRequestException ทั่วไป
      throw new BadRequestException('Validation failed for unknown reason');
    }
  }
}
