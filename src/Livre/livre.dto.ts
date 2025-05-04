/* eslint-disable prettier/prettier */
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateLivreDto {
  @IsString()
  @IsNotEmpty()
  titre: string;

  @IsString()
  @IsNotEmpty()
  auteur: string;

  @IsString()
  @IsNotEmpty()
  categorie: string;

  @IsString()
  @IsNotEmpty()
  langue: string;

  @IsString()
  @IsNotEmpty()
  couverture: string;
}
