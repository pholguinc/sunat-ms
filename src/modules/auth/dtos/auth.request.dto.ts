import { IsNegative, IsNotEmpty, IsString, IsStrongPassword } from "class-validator";

export class AuthRequestDto {
    @IsString()
    @IsNotEmpty()
    username: string;

    @IsStrongPassword()
    @IsNotEmpty()
    password: string;
}