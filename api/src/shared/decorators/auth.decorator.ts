import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { ERole } from '../enums/roles.enum.js';
import { AuthGuard } from '../../auth/guards/auth.guard.js';
import { RolesGuard } from '../guards/roles.guard.js';

export const ROLES_KEY = 'roles';

export function Auth(...roles: ERole[]) {
  return applyDecorators(
    SetMetadata(ROLES_KEY, roles),
    UseGuards(AuthGuard, RolesGuard),
  );
}
