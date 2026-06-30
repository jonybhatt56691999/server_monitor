import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class SignInDto {
  @ApiProperty({
    example: 'John Doe',
    description: 'User registered email',
  })
  @IsEmail()
  email!: string;
  @ApiProperty({
    example: '12345',
    description: 'password',
  })
  @IsString()
  password!: string;
}
