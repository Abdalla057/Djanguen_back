/* eslint-disable prettier/prettier */
import { IsString, IsInt, IsOptional } from 'class-validator';

export class UpdateChapitreDto {
  @IsString()
  @IsOptional()
  titre?: string;

  @IsInt()
  @IsOptional()
  numero?: number;

  @IsString()
  @IsOptional()
  resume?: string;

  @IsInt()
  @IsOptional()
  idLivre?: number;
}
