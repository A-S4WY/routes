import { Body, Controller, Post } from '@nestjs/common';
import { RouteService } from './route.service';
import { AllowedRoles, Role } from '@/decorators/roles.decorator';
import { RouteRegisterDto } from './dto/route-register.dto';

@Controller({ path: 'route', version: '1' })
export class RouteController {
    constructor(private readonly routeService: RouteService) {}

    @AllowedRoles(Role.ADMIN)
    @Post('register')
    async register(@Body() route: RouteRegisterDto) {
        return await this.routeService.create(new RouteRegisterDto(route))
    }
}
