import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RouteController } from '@/route/route.controller';
import { RouteService } from '@/route/route.service';
import { Route } from '@/route/entity/route.entity';
import { Vehicle } from '@/vehicle/entity/vehicle.entity';
import { User } from '@/user/entity/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    TypeOrmModule.forFeature([Vehicle]),
    TypeOrmModule.forFeature([Route])
  ],
  controllers: [RouteController],
  providers: [RouteService],
  exports: [RouteService]
})
export class RouteModule {}
