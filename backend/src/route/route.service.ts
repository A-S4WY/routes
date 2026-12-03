import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Route } from '@/route/entity/route.entity';
import { RouteRegisterDto } from '@/route/dto/route-register.dto';
import { validateOrThrow } from '@/app.utils';
import { Vehicle } from '@/vehicle/entity/vehicle.entity';
import { User } from '@/user/entity/user.entity';
import { WayPoint } from '@/waypoint/entity/waypoint.entity';
import { BaseException } from '@/exceptions/base.exception';

@Injectable()
export class RouteService {
    constructor(
            @InjectRepository(Route)
            private routeRepo: Repository<Route>,

            @InjectRepository(Vehicle)
            private vehicleRepo: Repository<Vehicle>,

            @InjectRepository(User)
            private userRepo: Repository<User>
    ) {}

    async create(route: RouteRegisterDto) {
        await validateOrThrow(route)
        const vehicle = await this.vehicleRepo.findOneBy({ licensePlate: route.vehiclePlate })
        if (!vehicle) {
            throw new BaseException(`Vehicle with license plate ${route.vehiclePlate} not found`)
        }

        const driver = await this.userRepo.findOneBy({ uuid: route.driverUuid })
        if (!driver) {
            throw new BaseException(`Driver not found`)
        }

        const supervisor = await this.userRepo.findOneBy({ uuid: route.supervisorUuid })
        if (!supervisor) {
            throw new BaseException(`Supervisor not found`)
        }

        /*
            Waypoints are not an entity in the db. It is simply a structure defined by the 3rd party map service.
            They will be provided as json objects when creating routes.
            Will probably need a hash identifier for them, smth to check equality? Not sure yet.
        */ 
        const waypoints: WayPoint[] = []
        const newRoute = this.routeRepo.create({
            name: route.name,
            vehicle: vehicle,
            driver: driver,
            supervisor: supervisor,
            waypoints: waypoints
        })
        return await this.routeRepo.insert(newRoute)
    }

    async find(name: string) {
        return await this.routeRepo.findOneByOrFail({"name": name})
    }
}
