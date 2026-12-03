import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from '@/auth/auth.service';
import { LoginDto } from '@/auth/dto/login.dto';
import { PublicRoute } from '@/decorators/public.decorator';
import { UserService } from '@/user/user.service';
import { BaseException } from '@/exceptions/base.exception';

@Controller({ path: 'auth', version: '1' })
export class AuthController {
    constructor(private authService: AuthService, private userService: UserService) {}

    @PublicRoute()
    @Post('login')
    async login(@Body() loginDto: LoginDto)
    {
        const user = await this.userService.findByUsername(loginDto.username);
        const IsUserValid = this.authService.validateUser(user, loginDto.password);
        if (!IsUserValid) {
            throw new BaseException("Invalid credentials", 401);
        }

        return this.authService.login(user);
    }
}
