import { IsOptional, IsString, Length, Matches } from 'class-validator';


export class RegisterDto {
    @IsString()
    @Length(3, 60)
    userName: string;

    @Matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { message: 'email must be a valid email' })
    email: string;

    @IsString()
    @Length(6, 72)
    password: string;
}