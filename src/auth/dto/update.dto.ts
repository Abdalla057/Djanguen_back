/* eslint-disable prettier/prettier */

import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from 'class-validator';

export class UpdateUserDto {
  @ApiPropertyOptional({ example: 'Diallo' })
  @IsOptional()
  @IsString()
  nom?: string;

  @ApiPropertyOptional({ example: 'Moussa' })
  @IsOptional()
  @IsString()
  prenom?: string;

  @ApiPropertyOptional({ example: 'moussa123' })
  @IsOptional()
  @IsString()
  pseudo?: string;

  @ApiPropertyOptional({ example: 'moussa@gmail.com' })
  @IsOptional()
  @IsEmail({}, { message: 'Email invalide' })
  email?: string;

  @ApiPropertyOptional({ example: '123456' })
  @IsOptional()
  @MinLength(6)
  motDePasse?: string;
  @IsOptional()
  
  @IsEnum(['ACTIF', 'INACTIF'])
  statut?: 'ACTIF' | 'INACTIF';
}