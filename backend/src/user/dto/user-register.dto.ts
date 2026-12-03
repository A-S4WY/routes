import { Role } from '@/decorators/roles.decorator';
import { UserInfoDto } from '@/user/dto/user-info.dto';
import { IsIn } from 'class-validator';

export class UserRegisterDto extends UserInfoDto
{
    @IsIn([Role.PASSENGER, Role.DRIVER, Role.SUPERVISOR, Role.ADMIN])
    role: Role

    constructor (userInfo: UserInfoDto, role: Role) {
        super(userInfo);
        this.role = role;
    }
}
