import { IsNegative, IsNotEmpty, IsString, IsStrongPassword } from "class-validator";

export class AuthLoginRequestDto {
    @IsString()
    @IsNotEmpty()
    username: string;

    @IsStrongPassword()
    @IsNotEmpty()
    password: string;
}