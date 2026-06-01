/* eslint-disable prettier/prettier */
import { Module } from "@nestjs/common";
import { RechercheService } from "./recherche.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Recherche } from "./recherche.entite";

@Module({
  imports: [TypeOrmModule.forFeature([Recherche])],
  providers: [RechercheService],
  exports: [RechercheService],
})
export class RechercheModule {}