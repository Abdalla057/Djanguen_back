/* eslint-disable prettier/prettier */
import { PartialType } from "@nestjs/mapped-types";
import { CreateLivreDto } from "../DTO/livre.dto";

export class UpdateLivreDto extends PartialType(CreateLivreDto) {}
