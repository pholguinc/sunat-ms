import { UserEntity } from '../entities/user.entity';

export class UserFactory {
    /**
     * Create a UserEntity from Prisma data
     */
    static createFromPrisma(data: {
        id: string;
        username: string;
        name: string;
        lastName: string;
        email: string;
        password: string;
        isActive: boolean;
        branchId: string;
        roleId: string;
        createdAt: Date;
        updatedAt: Date | null;
    }): UserEntity {
        return new UserEntity(
            data.id,
            data.username,
            data.name,
            data.lastName,
            data.email,
            data.password,
            data.isActive,
            data.branchId,
            data.roleId,
            data.createdAt,
            data.updatedAt,
        );
    }

    /**
     * Create a new UserEntity for registration
     */
    static createNew(
        id: string,
        username: string,
        name: string,
        lastName: string,
        email: string,
        hashedPassword: string,
        branchId: string,
        roleId: string,
    ): UserEntity {
        return new UserEntity(
            id,
            username,
            name,
            lastName,
            email,
            hashedPassword,
            true,
            branchId,
            roleId,
            new Date(),
            null,
        );
    }
}
