import { INestApplication } from '@nestjs/common';
import { GlobalExceptionFilter } from './exceptions/exception-filter';
import { validate, ValidationError } from 'class-validator';
import { BaseException } from '@/exceptions/base.exception';

const API_PREFIX = "/api"
const API_V1 = "v1"

export const ROUTES = {
  auth: `${API_PREFIX}/${API_V1}/auth`,
  user: `${API_PREFIX}/${API_V1}/user`,
  vehicle: `${API_PREFIX}/${API_V1}/vehicle`,
  route: `${API_PREFIX}/${API_V1}/route`,
}

export function configureApp(app : INestApplication) {
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.setGlobalPrefix(API_PREFIX);
  app.enableVersioning();
  app.enableCors();
}

function extractErrorMessages(errors : ValidationError[]) {
  let errorMessages : string[] = [];
  for(const error of errors) {
    if (error.constraints) {
      errorMessages.push(...Object.values(error.constraints))
    }
    if (error.children) {
      errorMessages.push(...extractErrorMessages(error.children));
    }
  }
  return errorMessages;
}

export async function validateOrThrow(dto : any) {
  const errors = await validate(dto);
  const errorMessages = extractErrorMessages(errors);
  if (errors.length > 0) {
    throw new BaseException("Validation Error", 400, {
      violations: errorMessages
    });
  }
}
  