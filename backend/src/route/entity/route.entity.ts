import { Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn } from 'typeorm';
import { User } from '@/user/entity/user.entity';
import { Vehicle } from '@/vehicle/entity/vehicle.entity';
import { WayPoint } from '@/waypoint/entity/waypoint.entity';

@Entity("routes")
export class Route
{
    @PrimaryColumn()
    name: string;
    
    @ManyToOne(() => Vehicle, (vehicle) => vehicle.routes, {
        nullable: true,
        onDelete: 'SET NULL',
    })
    @JoinColumn({ name: 'vehicle' })
    vehicle: Vehicle;
    
    @ManyToOne(() => User, (driver) => driver.driverRoutes, {
        nullable: true,
        onDelete: 'SET NULL',
    })
    @JoinColumn({ name: 'driver' })
    driver: User;
    
    @ManyToOne(() => User, (supervisor) => supervisor.supervisorRoutes, {
        nullable: true,
        onDelete: 'SET NULL',
    })
    @JoinColumn({ name: 'supervisor' })
    supervisor: User;
    
    waypoints: WayPoint[];
}