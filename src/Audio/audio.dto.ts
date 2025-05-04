/* eslint-disable prettier/prettier */
import { IsString, IsInt, IsNotEmpty } from 'class-validator';

export class CreateAudioDto {
  @IsString()
  @IsNotEmpty()
  url: string;

  @IsString()
  @IsNotEmpty()
  format: string;

  @IsString()
  @IsNotEmpty()
  langue: string;

  @IsInt()
  @IsNotEmpty()
  idChapitre: number;
}
