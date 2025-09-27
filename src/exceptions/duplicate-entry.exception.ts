import { HttpException, HttpStatus } from '@nestjs/common';
import { ErrorCode } from './error-codes.enum';

export class DuplicateEntryException extends HttpException {
  constructor(message: string = 'Entrada duplicada', errorCode: ErrorCode = ErrorCode.EMAIL_ALREADY_EXISTS) {
    super(
      {
        message,
        errorCode,
        statusCode: HttpStatus.BAD_REQUEST,
      },
      HttpStatus.BAD_REQUEST,
    );
  }
}