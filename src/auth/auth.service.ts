import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { comparePassword, hashPassword } from '../common/hashing';


@Injectable()
export class AuthService {
    constructor(
        private readonly users: UsersService,
        private readonly jwt: JwtService,
    ) { }

    async register({ userName, password, email }: {
        userName: string;
        password: string;
        email: string;
    }): Promise<{ accessToken: string; }> {
        const hash = await hashPassword(password);

        const user = await this.users.create({
            userName,
            email,
            password: hash
        });

        const accessToken = await this.jwt.signAsync({
            sub: user.id,
            userName: user.userName
        });

        return { accessToken };
    }


    async login({ login, password }: {
        login: string;
        password: string;
    }): Promise<{ accessToken: string; }> {
        const user = await this.users.findByLogin(login);
        if (!user) {
            throw new UnauthorizedException('invalid login or password');
        }


        const valid = await comparePassword({
            plain: password,
            hash: user.password
        });

        if (!valid) {
            throw new UnauthorizedException('invalid login or password');
        }

        const accessToken = await this.jwt.signAsync({
            sub: user.id,
            userName: user.userName
        });

        return { accessToken };
    }
}