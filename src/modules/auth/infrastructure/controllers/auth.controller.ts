import { Controller, Post, Body, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AuthLoginUseCase } from '../../application/use-cases/commands/auth-login.use-case';
import { AuthRegisterUseCase } from '../../application/use-cases/commands/auth-register.use-case';
import { AuthLoginRequestDto } from '../../application/dtos/requests/auth-login-request.dto';
import { AuthRegisterRequestDto } from '../../application/dtos/requests/auth-register-request.dto';
import { AuthLoginResponseDto } from '../../application/dtos/responses/auth-login-response.dto';
import { AuthRegisterResponseDto } from '../../application/dtos/responses/auth-register-response.dto';
import { ApiErrorResponses, ApiSuccessResponse } from 'src/utils/decorators/api-swagger.decorator';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(
        private readonly loginUseCase: AuthLoginUseCase,
        private readonly registerUseCase: AuthRegisterUseCase,
    ) { }

    @Post('register')
    @ApiOperation({
        summary: 'Registrar un nuevo usuario',
        description: 'Crea una nueva cuenta de usuario con username y password',
    })
    @ApiSuccessResponse(
        HttpStatus.CREATED,
        'Usuario registrado exitosamente',
        AuthRegisterResponseDto,
    )
    @ApiErrorResponses(
        HttpStatus.BAD_REQUEST,
        HttpStatus.CONFLICT,
        HttpStatus.INTERNAL_SERVER_ERROR,
    )
    async register(@Body() body: AuthRegisterRequestDto): Promise<AuthRegisterResponseDto> {
        return this.registerUseCase.execute(body);
    }

    @Post('login')
    @ApiOperation({
        summary: 'Iniciar sesión',
        description: 'Autentica un usuario y devuelve un token JWT',
    })
    @ApiSuccessResponse(
        HttpStatus.OK,
        'Login exitoso',
        AuthLoginResponseDto,
    )
    @ApiErrorResponses(
        HttpStatus.BAD_REQUEST,
        HttpStatus.UNAUTHORIZED,
        HttpStatus.INTERNAL_SERVER_ERROR,
    )
    async login(@Body() body: AuthLoginRequestDto): Promise<AuthLoginResponseDto> {
        return this.loginUseCase.execute(body);
    }
}
