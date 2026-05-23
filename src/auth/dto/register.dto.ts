/* eslint-disable prettier/prettier */

import {
  IsEmail,
  IsNotEmpty,
  MinLength,
  IsString,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'Diallo' })
  @IsString()
  @IsNotEmpty()
  nomUtilisateur!: string;

  @ApiProperty({ example: 'Moussa' })
  @IsString()
  @IsNotEmpty()
  prenomUtilisateur!: string;

  @ApiProperty({ example: 'moussa123' })
  @IsString()
  @IsNotEmpty()
  pseudo!: string;

  @ApiProperty({ example: 'moussa@gmail.com' })
  @IsEmail({}, { message: 'Email invalide' })
  email!: string;

  @ApiProperty({
    example: '123456',
    minLength: 6,
    description: 'Mot de passe (minimum 6 caractères)',
  })
  @IsNotEmpty({ message: 'Mot de passe requis' })
  @MinLength(6, { message: 'Minimum 6 caractères' })
  motDePasse!: string;
}