/* eslint-disable prettier/prettier */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreatePageDto {
  @ApiProperty({
    example: 1,
    description: 'Numéro de la page dans le livre',
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  numero?: number;

  @ApiPropertyOptional({
    example: 'Contenu de la page extrait du PDF',
  })
  @IsOptional()
  @IsString()
  contenu?: string;

  @ApiPropertyOptional({
    example: 'page-1.png',
    description: 'Image générée ou extraite de la page',
  })
  @IsOptional()
  @IsString()
  image?: string;

  @ApiProperty({
    example: 12,
    description: 'ID du chapitre associé',
  })
  @IsInt()
  @IsNotEmpty()
  chapitreId!: number;
}
