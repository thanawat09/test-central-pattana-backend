import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersDocument } from 'src/common/schemas/users.schema';
import { LoginDto } from 'src/modules/auth/dto/auth-login.dto';
import { RegisterDto } from 'src/modules/auth/dto/auth-regiter.dto';
import { UsersService } from 'src/modules/users/users.service';

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService, private readonly jwtService: JwtService) { }

    async login(reqData: LoginDto) {
        const user = await this.usersService.getUserByUsername(reqData.username);
        if (!user) {
            throw new NotFoundException('Username not found');
        }

        const accessToken = this.generateToken(user);
        return { accessToken };
    }
    async register(reqData: RegisterDto) {
        const userExists = await this.usersService.getUserByUsername(reqData.username);
        if (userExists) {
            throw new ConflictException('Username already exists');
        }
        await this.usersService.createUser(reqData);
    }

    private generateToken(user: UsersDocument) {
        return this.jwtService.sign({
            username: user.username,
            sub: user._id,
        });
    }
}
