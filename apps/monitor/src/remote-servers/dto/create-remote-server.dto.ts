import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsObject } from 'class-validator';

export class CreateRemoteServerDto {
  @ApiProperty({
    example: 'Sever Name',
    description: 'Server full name',
  })
  @IsString()
  name!: string;

  @ApiProperty({
    example: 'Server Description',
    description: 'Descripbe What it will do',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: 'JConfiguration',
    description: 'Add configuration',
  })
  @IsObject()
  config!: Record<string, any>;
}
