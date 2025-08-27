import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly auth: AuthService
    ) { }

    @Post('register')
    async register(
        @Body() { userName, email, password }: RegisterDto
    ) {
        const reponse = await this.auth.register({ userName, password, email });

        return {
            statusCode: HttpStatus.CREATED,
            message: 'User created successfully',
            data: reponse,
        };
    }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    async login(
        @Body() { login, password }: LoginDto
    ) {
        const reponse = await this.auth.login({ login, password });

        return {
            statusCode: HttpStatus.OK,
            message: 'User successfully verified',
            data: reponse,
        };
    }
}