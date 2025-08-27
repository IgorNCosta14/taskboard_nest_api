import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IUsersRepository } from '../users-repository.interface';
import { User } from '../../user.entity';
import { CreateUserDto } from 'src/users/dtos/create-user.dto';

@Injectable()
export class UsersRepository implements IUsersRepository {
    constructor(
        @InjectRepository(User)
        private readonly orm: Repository<User>,
    ) { }

    async findById(id: string) {
        return await this.orm.findOne({ where: { id } });
    }

    async findByUserName(userName: string) {
        return await this.orm.findOne({ where: { userName } });
    }

    async findByEmail(email: string) {
        return await this.orm.findOne({ where: { email } });
    }

    async findByLogin(login: string) {
        return await this.orm.findOne({
            where: [
                { userName: login },
                { email: login }
            ]
        });
    }

    async create({ userName, email, password }: CreateUserDto) {
        const user = this.orm.create({ userName, email, password });
        return await this.orm.save(user);
    }
}