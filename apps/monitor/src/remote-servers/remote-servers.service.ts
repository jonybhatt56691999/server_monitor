import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRemoteServerDto } from './dto/create-remote-server.dto';
import { UpdateRemoteServerDto } from './dto/update-remote-server.dto';
import { InjectRepository } from '@nestjs/typeorm';
import {
  RemoteServer,
  RemoteSeverStatus,
} from './entities/remote-server.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RemoteServersService {
  constructor(
    @InjectRepository(RemoteServer)
    private repo: Repository<RemoteServer>,
  ) {}

  create(createRemoteServerDto: CreateRemoteServerDto, ownerId: string) {
    const remoterServer = this.repo.create({
      ...createRemoteServerDto,
      ownerId: ownerId,
      status: RemoteSeverStatus.UNKNOWN,
    });

    return this.repo.save(remoterServer);
  }

  async getById(id: string, ownerId: string) {
    const server = await this.repo.findOneBy({ id, ownerId });

    if (!server) {
      throw new NotFoundException('Remote Server not found');
    }

    return server;
  }

  findAll(ownerId: string) {
    return this.repo.find({
      where: {
        ownerId,
      },
    });
  }

  findOne(id: string, ownerId: string) {
    return this.repo.findOne({ where: { id, ownerId } });
  }

  async update(
    id: string,
    updateRemoteServerDto: UpdateRemoteServerDto,
    ownerId: string,
  ) {
    await this.repo.update({ id, ownerId }, updateRemoteServerDto);
    return this.repo.findOne({ where: { id, ownerId } });
  }

  remove(id: string, ownerId: string) {
    return this.repo.delete({ id, ownerId });
  }
}
