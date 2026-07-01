import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class SignInDto {
  @ApiProperty({
    example: 'johndoe@gmail.com',
    description: 'User registered email',
  })
  @IsEmail()
  email!: string;
  @ApiProperty({
    example: '123456',
    description: 'password',
  })
  @IsString()
  password!: string;
}
