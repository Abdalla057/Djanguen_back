/* eslint-disable prettier/prettier */

import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    example: 'user@gmail.com',
    description: 'Email de l’utilisateur',
  })
  @IsEmail({}, { message: 'Email invalide' })
  email!: string;

  @ApiProperty({
    example: '123456',
    description: 'Mot de passe de l’utilisateur',
    minLength: 6,
  })
  @IsNotEmpty({ message: 'Mot de passe requis' })
  @MinLength(6, { message: 'Minimum 6 caractères' })
  motDePasse!: string;
}