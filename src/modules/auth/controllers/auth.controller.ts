import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { AuthRequestDto } from '../dtos/auth.request.dto';
import { AuthLoginRequestDto } from '../dtos/auth-login.request.dto';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() body: AuthRequestDto) {
    return await this.authService.register(body.username, body.password);
  }

  @Post('login')
  async login(@Body() body: AuthLoginRequestDto) {
    return this.authService.login(body.username, body.password);
  }
}
