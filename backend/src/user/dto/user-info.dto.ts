import { IsEmail, IsNotEmpty, IsString, MinLength, MaxLength, IsIn } from 'class-validator';
import { Status } from '@/decorators/status.decorator';

export class UserInfoDto
{
    constructor(userInfo: UserInfoDto) {
        
        this.name = userInfo.name;
        this.email = userInfo.email;
        this.id = userInfo.id;
        this.username = userInfo.username;
        this.password = userInfo.password;
        this.phoneNumber = userInfo.phoneNumber;
        this.status = userInfo.status;
    }

    @IsString()
    @IsNotEmpty()
    @MinLength(2, { message: "Name must be at least 2 characters long" })
    @MaxLength(50, { message: "Name must be at most 50 characters long" })
    name: string;
    
    @IsEmail({}, { message: "Invalid email address" })
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(2, { message: "Name must be at least 2 characters long" })
    @MaxLength(50, { message: "Name must be at most 20 characters long" })
    id: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(4, { message: "Username must be at least 4 characters long" })
    @MaxLength(20, { message: "Username must be at most 20 characters long" })
    username: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(6, { message: "Password must be at least 6 characters long" })
    @MaxLength(100, { message: "Password must be at most 100 characters long" })
    password: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(10, { message: "Phone number must be at least 10 characters long" })
    @MaxLength(15, { message: "Phone number must be at most 15 characters long" })
    phoneNumber: string;

    @IsString()
    @IsNotEmpty()
    @IsIn([Status.UNSUBSCRIBED, Status.SUBSCRIBED])
    status: Status
}
