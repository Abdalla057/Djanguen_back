/* eslint-disable prettier/prettier */

import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class UpdatePageDto {
  @ApiPropertyOptional({
    example: 2,
    description: 'Numéro de la page',
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  numero?: number;

  @ApiPropertyOptional({
    example: 'Contenu mis à jour de la page',
  })
  @IsOptional()
  @IsString()
  contenu?: string;

  @ApiPropertyOptional({
    example: 'page-2.png',
    description: 'Image de la page',
  })
  @IsOptional()
  @IsString()
  image?: string;
}