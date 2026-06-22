import { IsOptional, IsString, IsObject } from 'class-validator';

export class CreateRemoteServerDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsObject()
  config!: Record<string, any>;
}
