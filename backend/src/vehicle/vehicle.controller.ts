import { Controller, Post, Body, Query, Get } from '@nestjs/common';
import { AllowedRoles, Role } from '@/decorators/roles.decorator';
import { VehicleRegisterDto } from './dto/vehicle-register.dto';
import { VehicleService } from './vehicle.service';

@Controller({ path: 'vehicle', version: '1' })
export class VehicleController {
    constructor(private readonly vehicleService: VehicleService) {}

    @AllowedRoles(Role.ADMIN)
    @Post('register')
    async register(@Body() vehicle: VehicleRegisterDto) {
        return await this.vehicleService.create(new VehicleRegisterDto(vehicle))
    }

    @AllowedRoles(Role.ADMIN)
    @Get('find')
    async find(@Query('plate') licensePlate: string) {
        return await this.vehicleService.find(licensePlate)
    }
}
