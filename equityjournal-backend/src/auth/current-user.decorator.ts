import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { RequestDenganUser } from './jwt-auth.guard.js';

// Pemakaian: someMethod(@CurrentUser() user: JwtPayload)
export const CurrentUser = createParamDecorator((_data: unknown, context: ExecutionContext) => {
  return context.switchToHttp().getRequest<RequestDenganUser>().user;
});
