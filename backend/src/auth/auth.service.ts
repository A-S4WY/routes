import bcrypt from 'bcrypt';
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JWTToken } from '@/auth/jwt/jwt-token';
import { User } from '@/user/entity/user.entity';

@Injectable()
export class AuthService {
    constructor(private jwtService: JwtService) {}

    validateUser(user: User, loginPassword: string)
    {
        return user && bcrypt.compareSync(loginPassword, user.password);
    }

    login(ValidatedUser: User)
    {
        const payload : JWTToken = { uuid: ValidatedUser.uuid, username: ValidatedUser.username, role: ValidatedUser.role };
        return {
            access_token: this.jwtService.sign(payload),
            userId: payload.uuid
        }
    }
}
