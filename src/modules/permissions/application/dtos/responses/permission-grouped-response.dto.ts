import { ApiProperty } from '@nestjs/swagger';

export class PermissionItemDto {
    @ApiProperty({ example: 'uuid-permission-123' })
    id: string;

    @ApiProperty({ example: 'create_users' })
    name: string;

    @ApiProperty({ example: 'create-users' })
    slug: string;

    @ApiProperty({ example: true })
    isActive: boolean;
}

export class ModuleWithPermissionsDto {
    @ApiProperty({ example: 'uuid-module-123' })
    id: string;

    @ApiProperty({ example: 'Usuarios' })
    name: string;

    @ApiProperty({ example: true })
    isActive: boolean;

    @ApiProperty({ type: [PermissionItemDto] })
    permissions: PermissionItemDto[];
}

export class PermissionGroupedResponseDto {
    @ApiProperty({ type: [ModuleWithPermissionsDto] })
    modules: ModuleWithPermissionsDto[];

    @ApiProperty({ example: 1 })
    currentPage: number;

    @ApiProperty({ example: 10 })
    totalPages: number;

    @ApiProperty({ example: 100 })
    totalItems: number;
}
