/* eslint-disable prettier/prettier */

import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class SaveHistoriqueDto {
  @ApiProperty({
    example: 1,
    description: 'ID de l’utilisateur',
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
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  dernierePage!: number;

  @ApiProperty({
    example: 2,
    description: 'Dernier audio écouté (ID ou index)',
    minimum: 0,
  })
  @IsInt()
  @Min(0)
  derniereAudio!: number;
}
