import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserService } from '../services/user.service';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private userService: UserService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredPermissionType = this.reflector.get<string>('permissionType', context.getHandler());

    if (!requiredPermissionType) {
      return true; // No permission required
    }

    const request = context.switchToHttp().getRequest();
    const userId = request.user?.id; // Assuming user is set by auth middleware

    if (!userId) {
      throw new ForbiddenException('Usuario no autenticado');
    }

    try {
      const userPermissions = await this.userService.getUserWithPermissions(userId);

      // Check if user has permission with the required type
      const hasPermission = userPermissions.role.modules.some(module =>
        module.permissions.some(permission => permission.value === requiredPermissionType) ||
        module.links.some(link =>
          link.permissions?.some(permission => permission.value === requiredPermissionType) ||
          link.toolbar?.some(permission => permission.value === requiredPermissionType)
        )
      );

      if (!hasPermission) {
        throw new ForbiddenException('No tienes permisos para esta operación');
      }

      return true;
    } catch (error) {
      throw new ForbiddenException('Error al verificar permisos');
    }
  }
}