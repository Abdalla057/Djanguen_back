/* eslint-disable prettier/prettier */

import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min, IsOptional } from 'class-validator';

export class SaveHistoriqueDto {
  @ApiProperty({
    example: 1,
    description: "ID de l'utilisateur",
  })
  @IsInt()
  utilisateurId!: number;

  @ApiProperty({
    example: 10,
    description: 'ID du livre',
  })
  @IsInt()
  livreId!: number;

  @ApiProperty({
    example: 5,
    description: 'Dernière page lue',
  })
  @IsInt()
  @Min(1)
  dernierePage!: number;

  @ApiProperty({
    example: 2,
    description: 'Dernier audio écouté',
  })
  @IsInt()
  @Min(0)
  derniereAudio!: number;

  @ApiProperty({
    example: 765,
    description: "Position de lecture de l'audio en secondes",
    required: false,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  positionAudio?: number;
}