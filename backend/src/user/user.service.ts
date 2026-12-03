import bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '@/user/entity/user.entity';
import { UserRegisterDto } from '@/user/dto/user-register.dto';
import { UserUpdateDto } from '@/user/dto/user-update.dto';
import { validateOrThrow } from '@/app.utils';
import { UserInfoDto } from '@/user/dto/user-info.dto';
import { Role } from '@/decorators/roles.decorator';


@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private repo: Repository<User>,
    ) {}

    async registerPassenger(userInfoDto: UserInfoDto)
    {
        const userRegisterDto = new UserRegisterDto(userInfoDto, Role.PASSENGER);
        return await this.register(userRegisterDto);
    }
    
    async registerDriver(userInfoDto: UserInfoDto)
    {
        const userRegisterDto = new UserRegisterDto(userInfoDto, Role.DRIVER);
        return await this.register(userRegisterDto);
    }
    
    async registerSupervisor(userInfoDto: UserInfoDto)
    {
        const userRegisterDto = new UserRegisterDto(userInfoDto, Role.SUPERVISOR);
        return await this.register(userRegisterDto);
    }

    async registerAdmin(userInfoDto: UserInfoDto)
    {
        const userRegisterDto = new UserRegisterDto(userInfoDto, Role.ADMIN);
        return await this.register(userRegisterDto);
    }

    async create(user: UserRegisterDto) {
        await validateOrThrow(user);
        const newUser = this.repo.create(user);
        const InsertResult = await this.repo.insert(newUser);
        if (InsertResult.identifiers.length === 0) {
            throw new Error("Failed to create user");
        }
        return InsertResult.identifiers[0];
    }

    async findById(id: string) {
        return await this.repo.findOneByOrFail({"uuid": id});
    }

    async findAll() {
        return await this.repo.find({
            where: [
                { role: Role.PASSENGER },
                { role: Role.DRIVER },
                { role: Role.SUPERVISOR },
            ],
            select: {
                uuid: true,
                role: true,
                name: true,
                id: true,
                email: true,
                phoneNumber: true,
                status: true,
            },
        });
    }

    async updateById(id: string, userUpdateDto: UserUpdateDto) {
        const update = new UserUpdateDto(userUpdateDto);
        await validateOrThrow(update);
        const result = await this.repo.update({ uuid: id }, update);
        if (!result.affected) {
            throw new NotFoundException(`User ${id} not found`);
        }
    }

    async deleteById(id: string) {
        const result = await this.repo.delete({ uuid: id });
        if (!result.affected) {
            throw new NotFoundException(`User ${id} not found`);
        }
    }
    
    async findByUsername(username: string) {
        return await this.repo.findOneByOrFail({"username": username});
    }
    
    private hashPassword(password: string)
    {
        return bcrypt.hashSync(password, 10);
    }

    private async register(userRegisterDto: UserRegisterDto)
    {
        userRegisterDto.password = this.hashPassword(userRegisterDto.password);
        return await this.create(userRegisterDto);
    }
}
