import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from 'prisma/prisma.service';
import { AuthRepositoryPort } from '../ports/auth-repository.port';
import { UserEntity } from 'src/modules/auth/domain/entities/user.entity';
import { UserFactory } from 'src/modules/auth/domain/factories/user.factory';
import { IAuthRegisterData } from 'src/modules/auth/domain/interfaces/auth-credentials.interface';

@Injectable()
export class AuthRepositoryImpl extends AuthRepositoryPort {
    constructor(private readonly prisma: PrismaService) {
        super();
    }

    async findByUsername(username: string): Promise<UserEntity | null> {
        const user = await this.prisma.user.findUnique({ where: { username } });
        if (!user) return null;

        return UserFactory.createFromPrisma(user);
    }

    async findByEmail(email: string): Promise<UserEntity | null> {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user) return null;

        return UserFactory.createFromPrisma(user);
    }

    async findByUsernameOrEmail(identifier: string): Promise<UserEntity | null> {
        const user = await this.prisma.user.findFirst({
            where: {
                OR: [
                    { username: identifier },
                    { email: identifier },
                ],
            },
        });
        if (!user) return null;

        return UserFactory.createFromPrisma(user);
    }

    async validatePassword(user: UserEntity, password: string): Promise<boolean> {
        return bcrypt.compare(password, user.password);
    }

    async create(data: IAuthRegisterData, hashedPassword: string): Promise<UserEntity> {
        const user = await this.prisma.user.create({
            data: {
                username: data.username,
                name: data.name,
                lastName: data.lastName,
                email: data.email,
                password: hashedPassword,
                branchId: data.branchId,
                roleId: data.roleId,
            },
        });

        return UserFactory.createFromPrisma(user);
    }
}
