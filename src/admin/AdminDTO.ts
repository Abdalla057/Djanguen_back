/* eslint-disable prettier/prettier */
// src/admin/dto/create-admin.dto.ts

import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAdminDto {
  @ApiProperty({
    example: 'admin@gmail.com',
    description: 'Email de l’administrateur',
  })
  @IsEmail({}, { message: 'Email invalide' })
  email!: string;

  @ApiProperty({
    example: '123456',
    description: 'Mot de passe de l’administrateur (min 6 caractères)',
    minLength: 6,
  })
  @IsNotEmpty({ message: 'Mot de passe requis' })
  @MinLength(6, { message: 'Le mot de passe doit contenir au moins 6 caractères' })
  password!: string;
}