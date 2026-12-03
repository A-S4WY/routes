import { IsEmail, IsIn, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';
import { Status } from '@/decorators/status.decorator';

export class UserUpdateDto {
    constructor(user: UserUpdateDto) {
        Object.assign(this, user);
    }

    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    @MaxLength(50)
    name: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    @MaxLength(50)
    id: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(4)
    @MaxLength(20)
    username: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(10)
    @MaxLength(15)
    phoneNumber: string;

    @IsIn([Status.UNSUBSCRIBED, Status.SUBSCRIBED])
    status: Status;
}
