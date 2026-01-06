import { UserEntity } from 'src/modules/auth/domain/entities/user.entity';
import { IAuthRegisterData } from 'src/modules/auth/domain/interfaces/auth-credentials.interface';

export abstract class AuthRepositoryPort {
    abstract findByUsername(username: string): Promise<UserEntity | null>;
    abstract findByEmail(email: string): Promise<UserEntity | null>;
    abstract findByUsernameOrEmail(identifier: string): Promise<UserEntity | null>;
    abstract create(data: IAuthRegisterData, hashedPassword: string): Promise<UserEntity>;
    abstract validatePassword(user: UserEntity, password: string): Promise<boolean>;
}
