import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { UserService } from '@/user/user.service';
import { AllowedRoles, Role } from '@/decorators/roles.decorator';
import { UserInfoDto } from '@/user/dto/user-info.dto';
import { UserUpdateDto } from '@/user/dto/user-update.dto';
import { PublicRoute } from '@/decorators/public.decorator';

@Controller({ path: 'user', version: '1' })
export class UserController {
    constructor(private readonly userService: UserService) {}

    @AllowedRoles(Role.ADMIN)
    @Post('register-driver')
    async registerDriver(@Body() userInfoDto: UserInfoDto)
    {
        return await this.userService.registerDriver(userInfoDto);
    }

    @AllowedRoles(Role.ADMIN)
    @Post('register-supervisor')
    async registerSupervisor(@Body() userInfoDto: UserInfoDto)
    {
        return await this.userService.registerSupervisor(userInfoDto);
    }

    @PublicRoute()
    @Post('register-admin')
    async registerAdmin(@Body() userInfoDto: UserInfoDto)
    {
        return await this.userService.registerAdmin(userInfoDto);
    }
    
    @AllowedRoles(Role.ADMIN)
    @Post('register-passenger')
    async registerPassenger(@Body() userInfoDto: UserInfoDto)
    {
        return await this.userService.registerPassenger(userInfoDto);
    }

    @AllowedRoles(Role.ADMIN)
    @Get()
    async findAll() {
        return await this.userService.findAll();
    }

    @AllowedRoles(Role.ADMIN)
    @Put(':id')
    async updateById(@Param('id') id: string, @Body() userUpdateDto: UserUpdateDto) {
        await this.userService.updateById(id, userUpdateDto);
    }

    @AllowedRoles(Role.ADMIN)
    @Delete(':id')
    async deleteById(@Param('id') id: string) {
        await this.userService.deleteById(id);
    }

    @AllowedRoles(Role.ANY)
    @Get('find/:id')
    async findById(@Param('id') id: string) {
        try {
            return await this.userService.findById(id);
        }
        catch(error){
            return error;
        }
    }

    @AllowedRoles(Role.ADMIN)
    @Get('find')
    async findByUsername(@Query('username') username: string) {
        try {
            return await this.userService.findByUsername(username);
        }
        catch(error){
            return error;
        }
    }
}
