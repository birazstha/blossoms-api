import { IsString, IsEmail, IsBoolean, IsDateString } from 'class-validator';

export class UserDto {
  @IsString()
  name!: string;

  @IsEmail()
  email!: string;

  @IsDateString()
  dob!: string;

  @IsString()
  phone!: string;

  @IsBoolean()
  status!: boolean;
}
