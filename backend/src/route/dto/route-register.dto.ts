import { WayPoint } from '@/waypoint/entity/waypoint.entity';
import { IsNotEmpty, IsUUID, IsArray } from 'class-validator';

export class RouteRegisterDto
{
    constructor(routeRegisterDto: RouteRegisterDto) {
        this.name = routeRegisterDto.name;
        this.vehiclePlate = routeRegisterDto.vehiclePlate;
        this.driverUuid = routeRegisterDto.driverUuid;
        this.supervisorUuid = routeRegisterDto.supervisorUuid;
        this.waypoints = routeRegisterDto.waypoints;
    }
    
    @IsNotEmpty()
    name: string;
    
    @IsNotEmpty()
    vehiclePlate: string;
    
    @IsNotEmpty()
    @IsUUID()
    driverUuid: string;
    
    @IsNotEmpty()
    @IsUUID()
    supervisorUuid: string;

    @IsArray()
    @IsNotEmpty()
    waypoints: WayPoint[];
}