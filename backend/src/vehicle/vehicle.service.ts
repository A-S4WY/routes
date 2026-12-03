import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Vehicle } from '@/vehicle/entity/vehicle.entity';
import { VehicleRegisterDto } from '@/vehicle/dto/vehicle-register.dto';
import { validateOrThrow } from '@/app.utils';

@Injectable()
export class VehicleService {
    constructor(
            @InjectRepository(Vehicle)
            private repo: Repository<Vehicle>
    ) {}
    
    async create(vehicle: VehicleRegisterDto) {
        await validateOrThrow(vehicle)
        const newVehicle = this.repo.create(vehicle)
        return await this.repo.insert(newVehicle)
    }

    async find(licensePlate: string) {
        return await this.repo.findOneByOrFail({"licensePlate": licensePlate})
    }
}
