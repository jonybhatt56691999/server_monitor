import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { LogSourcesService } from './log-sources.service';
import { CreateLogSourceDto } from './dto/create-log-source.dto';
import { UpdateLogSourceDto } from './dto/update-log-source.dto';
import { AuthGuard } from '@src/auth/auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
import type { ICurrentUser } from '@src/types/current-user.interface';
import { CurrentUser } from '@src/auth/cuurent-user.decorator';

@Controller('log-sources')
export class LogSourcesController {
  constructor(private readonly logSourcesService: LogSourcesService) {}

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Post()
  create(
    @Body() createLogSourceDto: CreateLogSourceDto,
    @CurrentUser() currentUser: ICurrentUser,
  ) {
    return this.logSourcesService.create(createLogSourceDto, currentUser.sub);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Get()
  findAll() {
    return this.logSourcesService.findAll();
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() currentUser: ICurrentUser) {
    return this.logSourcesService.findOne(id, currentUser.sub);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateLogSourceDto: UpdateLogSourceDto,
    @CurrentUser() currentUser: ICurrentUser,
  ) {
    return this.logSourcesService.update(
      id,
      updateLogSourceDto,
      currentUser.sub,
    );
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.logSourcesService.remove(id);
  }
}
