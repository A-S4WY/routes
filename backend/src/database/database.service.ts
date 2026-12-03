import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '@/user/entity/user.entity';
import { Vehicle } from '@/vehicle/entity/vehicle.entity';
import { Route } from '@/route/entity/route.entity';

@Injectable()
export class DatabaseService {
    constructor(
        @InjectRepository(User)
        private userRepo: Repository<User>,

        @InjectRepository(Vehicle)
        private vehicleRepo: Repository<Vehicle>,

        @InjectRepository(Route)
        private routeRepo: Repository<Route>
    ) {}

    async clearUsers() {
        await this.userRepo.deleteAll();
    }
    
    async clearVehicles() {
        await this.vehicleRepo.deleteAll();
    }

    async clearRoutes() {
        await this.routeRepo.deleteAll();
    }
}
