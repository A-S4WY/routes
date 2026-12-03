import { ExtractJwt, Strategy } from "passport-jwt";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { UserService } from "@/user/user.service";
import { JWTToken } from "@/auth/jwt/jwt-token";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {

    constructor(private userService: UserService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: process.env.JWT_SECRET
        });
    }

    async validate(payload: JWTToken) {
        const user = await this.userService.findById(payload.uuid);
        if (!user) {
            throw new UnauthorizedException("Invalid token");
        }
        return user;
    }

}
