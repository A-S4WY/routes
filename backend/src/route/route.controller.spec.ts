import request from 'supertest';
import { Test } from '@nestjs/testing';
import { VehicleModule } from '@/vehicle/vehicle.module';
import { UserModule } from '@/user/user.module';
import { DatabaseModule } from '@/database/database.module';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER } from '@nestjs/core';
import { GlobalExceptionFilter } from '@/exceptions/exception-filter';
import { INestApplication } from '@nestjs/common';
import { configureApp, ROUTES } from '@/app.utils';
import { DatabaseService } from '@/database/database.service';
import { VehicleService } from '@/vehicle/vehicle.service';
import { UserInfoDto } from '@/user/dto/user-info.dto';
import { VehicleRegisterDto } from '@/vehicle/dto/vehicle-register.dto';
import { RouteModule } from './route.module';
import { UserService } from '@/user/user.service';

describe('RouteController', () => {
  let app: INestApplication;
  let vehicleLicensePlate: string;
  let driverId: string;
  let supervisorId: string;

  beforeEach(async () => {
      const testModule = await Test.createTestingModule({
        imports: [
          ConfigModule.forRoot({ isGlobal: true }),
          RouteModule,
          VehicleModule,
          UserModule,
          DatabaseModule
        ],
        providers: [
          {
            provide: APP_FILTER,
            useClass: GlobalExceptionFilter
          }
        ]
      }).compile();
  
      app = testModule.createNestApplication();
      configureApp(app);
      await app.init();
      const dbService = app.get<DatabaseService>(DatabaseService);
      await dbService.clearRoutes();
      await dbService.clearUsers();
      await dbService.clearVehicles();
      
      vehicleLicensePlate = "1234 ا ب ت";
      const vehicleService = app.get<VehicleService>(VehicleService);
      await vehicleService.create(new VehicleRegisterDto({
        licensePlate: vehicleLicensePlate,
        make: "Honda",
        model: "Civic",
        capacity: 4,
        color: "Black"
      }));

      const userService = app.get<UserService>(UserService);
      const driver = await userService.registerDriver(new UserInfoDto({
        firstName: "John",
        lastName: "Doe",
        username: "johndoe_drv",
        password: "password",
        email: "johndoe@example.com",
        phoneNumber: "1234567890"
      }));
      driverId = driver.identifiers[0].uuid;
      
      const supervisor = await userService.registerSupervisor(new UserInfoDto({
          firstName: "John",
          lastName: "Doe",
          username: "johndoe_sup",
          password: "password",
          email: "johndoe@example.com",
          phoneNumber: "1234567890"
        }));
      supervisorId = supervisor.identifiers[0].uuid;
    });

  it('Failed Non-Existing Vehicle', async () => {
    const RouteRegisterDto = {
      name: "Route 1",
      vehiclePlate: "<Non-Existing License Plate>",
      driverUuid: driverId,
      supervisorUuid: supervisorId,
      waypoints: [{}] // Dummy wapoints for now
    };

    const resRegister = await request(app.getHttpServer()).post(`${ROUTES.route}/register`).send(RouteRegisterDto);

    expect(resRegister.status).toBe(400);
    expect(resRegister.body.message).toBe("Vehicle with license plate <Non-Existing License Plate> not found");
  });
  
  it('Failed Non-Existing Driver', async () => {
    const RouteRegisterDto = {
      name: "Route 1",
      vehiclePlate: vehicleLicensePlate,
      driverUuid: "d7cf07b6-33eb-4b3a-9f6c-afdb396f160e", // Non-existing driver UUID
      supervisorUuid: supervisorId,
      waypoints: [{}] // Dummy wapoints for now
    };

    const resRegister = await request(app.getHttpServer()).post(`${ROUTES.route}/register`).send(RouteRegisterDto);

    expect(resRegister.status).toBe(400);
    expect(resRegister.body.message).toBe("Driver not found");
  });

  it('Failed Non-Existing Supervisor', async () => {
    const RouteRegisterDto = {
      name: "Route 1",
      vehiclePlate: vehicleLicensePlate,
      driverUuid: driverId,
      supervisorUuid: "d7cf07b6-33eb-4b3a-9f6c-afdb396f160e", // Non-existing supervisor UUID
      waypoints: [{}] // Dummy wapoints for now
    };

    const resRegister = await request(app.getHttpServer()).post(`${ROUTES.route}/register`).send(RouteRegisterDto);

    expect(resRegister.status).toBe(400);
    expect(resRegister.body.message).toBe("Supervisor not found");
  });

  it('Successful Register', async () => {
    const RouteRegisterDto = {
      name: "Route 1",
      vehiclePlate: vehicleLicensePlate,
      driverUuid: driverId,
      supervisorUuid: supervisorId,
      waypoints: [{}] // Dummy waypoints for now
    };

    const resRegister = await request(app.getHttpServer()).post(`${ROUTES.route}/register`).send(RouteRegisterDto);

    expect(resRegister.status).toBe(201);
  });

  afterEach(async () => {
    await app.close();
  });
});
