import { Test} from '@nestjs/testing';
import { AuthController } from '@/auth/auth.controller';
import { AuthModule } from '@/auth/auth.module';
import { UserModule } from '@/user/user.module';
import { INestApplication } from '@nestjs/common';
import { DatabaseModule } from '@/database/database.module';
import { configureApp } from '@/app.utils';
import { DatabaseService } from '@/database/database.service';
import { ConfigModule } from '@nestjs/config';


describe('UserController', () => {
  let authController: AuthController;
  let app: INestApplication;

  beforeEach(async () => {
    const testModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        AuthModule,
        UserModule,
        DatabaseModule
      ]
    }).compile();

    app = await testModule.createNestApplication().init();
    configureApp(app);
    authController = app.get<AuthController>(AuthController);
    const dbService = app.get<DatabaseService>(DatabaseService);
    dbService.clearUsers();
  });

  afterEach(async () => {
    await app.close();
  });

});
