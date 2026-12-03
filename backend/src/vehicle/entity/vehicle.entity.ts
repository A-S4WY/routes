import { Route } from '@/route/entity/route.entity';
import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';

@Entity("vehicles")
export class Vehicle
{
    @PrimaryColumn()
    licensePlate: string;
    
    @Column()
    make: string;
    
    @Column()
    model: string;
    
    @Column()
    capacity: number;
    
    @Column()
    color: string;

    @OneToMany(() => Route, (route) => route.vehicle)
    routes: Route[];
}
