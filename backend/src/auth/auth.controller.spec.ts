import request from 'supertest';
import { APP_FILTER } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { INestApplication } from '@nestjs/common';
import { UserInfoDto } from '@/user/dto/user-info.dto';
import { LoginDto } from '@/auth/dto/login.dto';
import { AuthModule } from '@/auth/auth.module';
import { UserModule } from '@/user/user.module';
import { DatabaseModule } from '@/database/database.module';
import { configureApp, ROUTES } from '@/app.utils';
import { DatabaseService } from '@/database/database.service';
import { GlobalExceptionFilter } from '@/exceptions/exception-filter';
import { User } from '@/user/entity/user.entity';

describe('AuthController', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const testModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        AuthModule,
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
    await dbService.clearUsers();
  });

  it('Failed Register', async () => {
    const User1 : UserInfoDto = {
      firstName: "John",
      lastName: "Doe",
      username: "johndoe3",
      email: "<Invalid Email Address>",
      password: "password123",
      phoneNumber: "1234567890"
    };
    const response = await request(app.getHttpServer()).post(`${ROUTES.user}/register-passenger`).send(User1);
    expect(response.status).toBe(400);
    expect(response.body?.details?.violations).toHaveLength(1);
    expect(response.body.details.violations[0]).toBe("Invalid email address");

  });

  it('Successful Register and Failed Login', async () => {
    const User1 : UserInfoDto = {
      firstName: "John",
      lastName: "Doe",
      username: "johndoe3",
      email: "johndoe@hotmail.com",
      password: "password123",
      phoneNumber: "1234567890"
    };
    
    const resRegister = await request(app.getHttpServer()).post(`${ROUTES.user}/register-passenger`).send(User1);
    expect(resRegister.status).toBe(201);

    const credentials : LoginDto = {
      username: User1.username,
      password: "<Incorrect Password>"
    };
    const resLogin = await request(app.getHttpServer()).post(`${ROUTES.auth}/login`).send(credentials);
    expect(resLogin.status).toBe(401);
    expect(resLogin.body.message).toBe('Invalid credentials');
  });

  it('Successful Register and Successful Login', async () => {
    const User1 : UserInfoDto = {
      firstName: "John",
      lastName: "Doe",
      username: "johndoe3",
      email: "johndoe@hotmail.com",
      password: "password123",
      phoneNumber: "1234567890"
    };
    
    const resRegister = await request(app.getHttpServer()).post(`${ROUTES.user}/register-passenger`).send(User1);
    expect(resRegister.status).toBe(201);
    
    const credentials : LoginDto = {
      username: User1.username,
      password: User1.password
    };
    const resLogin = await request(app.getHttpServer()).post(`${ROUTES.auth}/login`).send(credentials);
    expect(resLogin.status).toBe(201);
  });
  
  it('Unauthenticated Access', async () => {
    const User1 : UserInfoDto = {
      firstName: "John",
      lastName: "Doe",
      username: "johndoe3",
      email: "johndoe@hotmail.com",
      password: "password123",
      phoneNumber: "1234567890"
    };
    
    const resRegister = await request(app.getHttpServer()).post(`${ROUTES.user}/register-passenger`).send(User1);
    expect(resRegister.status).toBe(201);

    const resProtected = await request(app.getHttpServer()).get(`${ROUTES.user}/find`).query({ username: User1.username });
    expect(resProtected.status).toBe(401);
    expect(resProtected.body.message).toBe('Unauthorized');

  });
  
  it('Authorized Access', async () => {
    const User1 : UserInfoDto = {
      firstName: "John",
      lastName: "Doe",
      username: "johndoe3",
      email: "johndoe@hotmail.com",
      password: "password123",
      phoneNumber: "1234567890"
    };
    
    const resRegister = await request(app.getHttpServer()).post(`${ROUTES.user}/register-passenger`).send(User1);
    expect(resRegister.status).toBe(201);

    const credentials : LoginDto = {
      username: User1.username,
      password: User1.password
    };
    const resLogin = await request(app.getHttpServer()).post(`${ROUTES.auth}/login`).send(credentials);
    expect(resLogin.status).toBe(201);
    const resProtected = await request(app.getHttpServer())
                                .get(`${ROUTES.user}/find/${resLogin.body.userId}`)
                                .set('Authorization', `Bearer ${resLogin.body.access_token}`)
    expect(resProtected.status).toBe(200);
    const foundUser : User = resProtected.body
    expect(foundUser.email).toBe(User1.email);

  });
  
  it('Unauthorized Access', async () => {
    const User1 : UserInfoDto = {
      firstName: "John",
      lastName: "Doe",
      username: "johndoe3",
      email: "johndoe@hotmail.com",
      password: "password123",
      phoneNumber: "1234567890"
    };
    
    const resRegister = await request(app.getHttpServer()).post(`${ROUTES.user}/register-passenger`).send(User1);
    expect(resRegister.status).toBe(201);

    const credentials : LoginDto = {
      username: User1.username,
      password: User1.password
    };
    const resLogin = await request(app.getHttpServer()).post(`${ROUTES.auth}/login`).send(credentials);
    expect(resLogin.status).toBe(201);

    const resProtected = await request(app.getHttpServer())
                                .get(`${ROUTES.user}/find`)
                                .set('Authorization', `Bearer ${resLogin.body.access_token}`)
                                .query({ username: User1.username });
    expect(resProtected.status).toBe(403);

  });

  afterEach(async () => {
    await app.close();
  });

});

