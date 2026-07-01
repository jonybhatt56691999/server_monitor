import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsObject, IsEnum } from 'class-validator';
import { LogSourceType } from '../entities/log-source.entity';
export class CreateLogSourceDto {
  @ApiProperty({
    example: 'Logs Name',
    description: 'Server full name',
  })
  @IsString()
  name!: string;

  @ApiProperty({
    example: 'Logs Description',
    description: 'Descripbe What it will do',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: { JConfiguration: 'value' },
    description: 'Add configuration',
  })
  @IsObject()
  config!: Record<string, any>;

  @IsEnum(LogSourceType)
  type?: LogSourceType;
}
