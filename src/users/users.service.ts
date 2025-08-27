import { Injectable, BadRequestException, Inject } from '@nestjs/common';
import { User } from './user.entity';
import { CreateUserDto } from './dtos/create-user.dto';
import type { IUsersRepository } from './repositories/users-repository.interface';
import { UsersRepository } from './repositories/implementation/users.repository';

@Injectable()
export class UsersService {
    constructor(
        @Inject(UsersRepository)
        private readonly repo: IUsersRepository,
    ) { }

    async findByUserName(userName: string) {
        return await this.repo.findByUserName(userName);
    }

    async findByEmail(email: string) {
        return await this.repo.findByEmail(email);
    }

    async findByLogin(login: string) {
        return await this.repo.findByLogin(login);
    }

    async create({
        userName,
        email,
        password
    }: CreateUserDto): Promise<User> {
        const userNameAlreadyInUse = await this.repo.findByUserName(userName);

        if (userNameAlreadyInUse) {
            throw new BadRequestException('username already in use');
        }

        const emailAlreadyInUse = await this.repo.findByEmail(email);

        if (emailAlreadyInUse) {
            throw new BadRequestException('Email already in use');
        }

        return this.repo.create({
            userName,
            email,
            password
        });
    }
}
