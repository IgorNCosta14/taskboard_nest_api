import { CreateUserDto } from '../dtos/create-user.dto';
import { User } from '../user.entity';

export interface IUsersRepository {
    findById(id: string): Promise<User | null>;
    findByUserName(userName: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    findByLogin(login: string): Promise<User | null>;
    create({ userName, email, password }: CreateUserDto): Promise<User>;
}