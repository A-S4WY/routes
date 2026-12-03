import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseService } from '@/database/database.service';
import { User } from '@/user/entity/user.entity';
import { Vehicle } from '@/vehicle/entity/vehicle.entity';
import { Route } from '@/route/entity/route.entity';

@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                type: 'better-sqlite3',
                database: config.get<string>('DB_NAME'),
                autoLoadEntities: true,
                synchronize: true,
            }),
        }),
        TypeOrmModule.forFeature([User]),
        TypeOrmModule.forFeature([Vehicle]),
        TypeOrmModule.forFeature([Route]),
    ],
    providers: [DatabaseService],
    exports: [DatabaseService]
})
export class DatabaseModule {}
