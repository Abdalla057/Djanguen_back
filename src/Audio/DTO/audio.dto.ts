/* eslint-disable prettier/prettier */
import { ApiProperty } from "@nestjs/swagger";
import { IsInt, Min } from "class-validator";
import { Transform } from "class-transformer";

export class CreateAudioDto {
  @ApiProperty({
    example: 1,
    description: "Page de début de l’audio",
    minimum: 1,
  })
  @Transform(({ value }) => parseInt(value , 10))
  @IsInt({ message: "pageDebut doit être un entier" })
  @Min(1, { message: "pageDebut doit être supérieur ou égal à 1" })
  pageDebut!: number;

  @ApiProperty({
    example: 5,
    description: "Page de fin de l’audio",
    minimum: 1,
  })
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt({ message: "pageFin doit être un entier" })
  @Min(1, { message: "pageFin doit être supérieur ou égal à 1" })
  pageFin!: number;
}
