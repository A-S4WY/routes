import request from 'supertest'
import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { VehicleModule } from '@/vehicle/vehicle.module';
import { DatabaseModule } from '@/database/database.module';
import { APP_FILTER } from '@nestjs/core';
import { GlobalExceptionFilter } from '@/exceptions/exception-filter';
import { configureApp, ROUTES } from '@/app.utils';
import { DatabaseService } from '@/database/database.service';
import { VehicleRegisterDto } from './dto/vehicle-register.dto';

describe('VehicleController', () => {
  let app: INestApplication;
  
  beforeEach(async () => {
    const testModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        VehicleModule,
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
    await dbService.clearVehicles();
  });

  it('Failed Register', async () => {
    const vehicle1 : VehicleRegisterDto = {
      licensePlate: "1234ابت",
      make: "Honda",
      model: "Civic",
      capacity: 4,
      color: "Black"
    };
    
    const resRegister = await request(app.getHttpServer()).post(`${ROUTES.vehicle}/register`).send(vehicle1);
    expect(resRegister.status).toBe(400);
    expect(resRegister.body?.details?.violations).toHaveLength(1)
    expect(resRegister.body?.details?.violations[0]).toBe("Invalid License Plate Number")
  });

  it('Successful Register and Failed Find', async () => {
    const vehicle1 : VehicleRegisterDto = {
      licensePlate: "1234 ا ب ت",
      make: "Honda",
      model: "Civic",
      capacity: 4,
      color: "Black"
    };
    
    const resRegister = await request(app.getHttpServer()).post(`${ROUTES.vehicle}/register`).send(vehicle1);
    expect(resRegister.status).toBe(201);

    const resFind = await request(app.getHttpServer()).get(`${ROUTES.vehicle}/find`).query({ plate: "<Incorrect License Plate>" });
    expect(resFind.status).toBe(400);
    expect(resFind.body.message).toBe("Entity not found");
  });

  it('Successful Register and Successful Find', async () => {
    const vehicle1 : VehicleRegisterDto = {
      licensePlate: "1234 ا ب ت",
      make: "Honda",
      model: "Civic",
      capacity: 4,
      color: "Black"
    };
    
    const resRegister = await request(app.getHttpServer()).post(`${ROUTES.vehicle}/register`).send(vehicle1);
    expect(resRegister.status).toBe(201);

    const resFind = await request(app.getHttpServer()).get(`${ROUTES.vehicle}/find`).query({ plate: vehicle1.licensePlate });
    expect(resFind.status).toBe(200);
    expect(resFind.body.licensePlate).toBe(vehicle1.licensePlate);
  });

  afterEach(async () => {
    await app.close();
  });
});
