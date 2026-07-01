import { Injectable } from '@nestjs/common';
import { CreateLogSourceDto } from './dto/create-log-source.dto';
import { UpdateLogSourceDto } from './dto/update-log-source.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { LogSource, LogSourceStatus } from './entities/log-source.entity';
import { Repository } from 'typeorm';

@Injectable()
export class LogSourcesService {
  constructor(
    @InjectRepository(LogSource)
    private logSourceRepository: Repository<LogSource>,
  ) {}
  create(createLogSourceDto: CreateLogSourceDto, ownerId: string) {
    const logSource = this.logSourceRepository.create({
      ...createLogSourceDto,
      ownerId,
      status: LogSourceStatus.UNKOWN,
    });
    return this.logSourceRepository.save(logSource);
  }

  findAll() {
    return this.logSourceRepository.find();
  }

  findOne(id: string, ownerId?: string) {
    return this.logSourceRepository.findOne({ where: { id, ownerId } });
  }

  update(id: string, updateLogSourceDto: UpdateLogSourceDto, ownerId?: string) {
    return this.logSourceRepository.update({ id, ownerId }, updateLogSourceDto);
  }

  remove(id: string, ownerId?: string) {
    return this.logSourceRepository.delete({ id, ownerId });
  }
}
