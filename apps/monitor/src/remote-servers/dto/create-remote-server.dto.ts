import { IsOptional, IsString } from 'class-validator';

export class CreateRemoteServerDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @Object()
  config!: Record<string, any>;
}
