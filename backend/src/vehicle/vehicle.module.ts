import { Module } from '@nestjs/common';
import { VehicleController } from '@/vehicle/vehicle.controller';
import { VehicleService } from '@/vehicle/vehicle.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vehicle } from '@/vehicle/entity/vehicle.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Vehicle])
  ],
  controllers: [VehicleController],
  providers: [VehicleService],
  exports: [VehicleService]
})
export class VehicleModule {}
