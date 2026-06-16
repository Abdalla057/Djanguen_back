/* eslint-disable prettier/prettier */

// src/livre/DTO/create-livre.dto.ts

import { IsString, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLivreDto {
  @ApiProperty({
    example: 'Le Coran',
    description: 'Titre du livre',
  })
  @IsString()
  @IsNotEmpty()
  titre?: string;

  @ApiProperty({
    example: 'Auteur X',
    description: 'Auteur du livre',
  })
  @IsString()
  @IsNotEmpty()
  auteur?: string;

  @ApiProperty({
    example: 'Description du livre',
    description: 'Résumé ou description du livre',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  description?: string;

  @ApiProperty({
    example: 'Religion',
    description: 'Catégorie du livre',
  })
  @IsString()
  @IsNotEmpty()
  categorie?: string;
  
  @ApiProperty({
    example: 'Tag1, Tag2',
    description: 'Tags associés au livre',
  })
  @IsString()
  @IsNotEmpty()
  tag?: string
}