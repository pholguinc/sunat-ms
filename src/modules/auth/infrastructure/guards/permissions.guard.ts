
import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from '../decorators/require-permissions.decorator';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class PermissionsGuard implements CanActivate {
    constructor(
        private reflector: Reflector,
        private prisma: PrismaService
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const requiredPermissions = this.reflector.getAllAndOverride<string[]>(PERMISSIONS_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        if (!requiredPermissions) {
            return true;
        }

        const { user } = context.switchToHttp().getRequest();

        if (!user || !user.sub) {
            throw new ForbiddenException('Usuario no autenticado o ID no válido para verificar permisos.');
        }

        // Fetch user permissions from DB
        console.log('🔍 PermissionsGuard: Checking user ID:', user.sub);

        const userDb = await this.prisma.user.findUnique({
            where: { id: user.sub },
            include: {
                role: {
                    include: {
                        rolePermissions: {
                            include: {
                                permission: true
                            }
                        }
                    }
                }
            }
        });

        if (!userDb) {
            console.error('❌ PermissionsGuard: User not found in DB with ID:', user.sub);
            throw new ForbiddenException('Usuario no encontrado.');
        }

        if (!userDb.role) {
            console.error('❌ PermissionsGuard: User found but HAS NO ROLE. User data:', JSON.stringify(userDb, null, 2));
            throw new ForbiddenException('Usuario sin rol asignado.');
        }

        // Flatten permissions
        const userPermissions = userDb.role.rolePermissions.map(rp => rp.permission.slug);

        // Check if user has ALL required permissions (or SOME? Usually SOME for endpoints like "read or write", but typically use RequirePermissions('read') implies ONE. 
        // If I pass multiple, usually it implies ANY or ALL. Let's assume ANY for flexibility or check documentation.
        // Standard RBAC: specific permission required.

        const hasPermission = requiredPermissions.some(permission => userPermissions.includes(permission));

        if (!hasPermission) {
            throw new ForbiddenException(`No tienes permisos suficientes. Requiere: ${requiredPermissions.join(', ')}`);
        }

        return true;
    }
}
