import { Module } from '@nestjs/common';
import { RemoteServersService } from './remote-servers.service';
import { RemoteServersController } from './remote-servers.controller';
import { AuthModule } from '@src/auth/auth.module';
import { AuthGuard } from '@src/auth/auth.guard';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RemoteServer } from './entities/remote-server.entity';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([RemoteServer])],
  controllers: [RemoteServersController],
  providers: [RemoteServersService, AuthGuard],
})
export class RemoteServersModule {}
