import { IsString, Length } from 'class-validator';


export class LoginDto {
    @IsString()
    @Length(3, 120)
    login: string;


    @IsString()
    @Length(6, 72)
    password: string;
}