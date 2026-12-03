import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { JwtStrategy } from '@/auth/jwt/jwt.strategy';
import { AuthNGuard } from '@/auth/guards/authN.guard';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '@/auth/auth.service';
import { AuthController } from '@/auth/auth.controller';
import { UserModule } from '@/user/user.module';
import { APP_GUARD } from '@nestjs/core';
import { AuthZGuard } from './guards/authZ.guard';

@Module({
  imports: [
    UserModule,
    PassportModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1h' }
      })
    })
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy,
    {
      provide: APP_GUARD,
      useClass: AuthNGuard
    },
    {
      provide: APP_GUARD,
      useClass: AuthZGuard
    }],
  exports: [AuthService]
})
export class AuthModule {}
