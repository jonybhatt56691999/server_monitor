import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LogSource } from './entities/log-source.entity';
import { LogSourcesController } from './log-sources.controller';
import { LogSourcesService } from './log-sources.service';
import { AuthGuard } from '@src/auth/auth.guard';
import { JwtService } from '@nestjs/jwt';
import { AuthModule } from '@src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([LogSource]), AuthModule],
  controllers: [LogSourcesController],
  providers: [LogSourcesService],
})
export class LogSourcesModule {}
