import { Column, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Role } from '@/decorators/roles.decorator'
import { Status } from '@/decorators/status.decorator'
import { Route } from '@/route/entity/route.entity';

@Entity("users")
export class User
{
    
    @PrimaryGeneratedColumn("uuid")
    uuid: string;
    
    @Column({
        type: 'simple-enum',
        enum: Role,
        default: Role.PASSENGER
    })
    role: Role;
    
    @Column()
    name: string;

    @Column()
    id: string;
    
    @Unique("Email must be unique", ["email"])
    @Column()
    email: string;
    
    @Unique("Username must be unique", ["username"])
    @Column()
    username: string;
    
    @Column()
    password: string;

    @Column({
        type: 'simple-enum',
        enum: Status,
        default: Status.UNSUBSCRIBED
    })
    status: Status;
    
    @Unique("Phonenumber must be unique", ["phoneNumber"])
    @Column()
    phoneNumber: string;

    @OneToMany(() => Route, (route) => route.driver)
    driverRoutes: Route[];

    @OneToMany(() => Route, (route) => route.supervisor)
    supervisorRoutes: Route[];
}
