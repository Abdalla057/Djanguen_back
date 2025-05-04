/* eslint-disable prettier/prettier */
/* eslint-disable prettier/prettier */
// src/admin/dto/create-admin.dto.ts
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
export class CreateAdminDto {
  @IsEmail({}, { message: 'Email invalide' })
  email: string;

  @IsNotEmpty({ message: 'Mot de passe requis' })
  @MinLength(6, { message: 'Le mot de passe doit contenir au moins 6 caractères' })
  password: string;
}
