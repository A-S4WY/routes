import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';
import { BaseException } from './base.exception';
import { EntityNotFoundError, QueryFailedError } from 'typeorm';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        let errResponse: BaseException;
        if (exception instanceof BaseException) {
            errResponse = exception;
        }
        else if (exception instanceof HttpException) {
            errResponse = new BaseException(exception.message, exception.getStatus());
        }
        else if (exception instanceof EntityNotFoundError) {
            errResponse = new BaseException("Entity not found", 400, exception)
        }
        else if (exception instanceof QueryFailedError) {
            errResponse = new BaseException(exception.message, 400, exception)
        }
        else {
            console.log(exception);
            errResponse = new BaseException("Internal Server Error", 500, exception);
        }
        response.status(errResponse.status).json(errResponse);
    }
}