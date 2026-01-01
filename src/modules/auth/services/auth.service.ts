import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { AuthResponseDto } from '../dtos/auth.response.dto';
import { AuthRepository } from '../repositories/auth.repository';

@Injectable()
export class AuthService {
  constructor(
    private readonly repo: AuthRepository,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(username: string, password: string): Promise<User> {
    const user = await this.repo.findByUsername(username);
    if (!user) throw new UnauthorizedException('Usuario no encontrado');

    const isValid = await this.repo.validatePassword(user, password);
    if (!isValid) throw new UnauthorizedException('Contraseña incorrecta');

    return user;
  }

  async register(username: string, password: string) {
    const existingUser = await this.repo.findByUsername(username);
    if (existingUser) throw new Error('El usuario ya existe');

    const hashedPassword = await bcrypt.hash(password, 10);
    await this.repo.create(username, hashedPassword);

    return new AuthResponseDto('Usuario registrado exitosamente');
  }

  async login(username: string, password: string) {
    const user = await this.validateUser(username, password);

    const payload = { sub: user.id, username: user.username };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
