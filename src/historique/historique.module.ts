/* eslint-disable prettier/prettier */
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Historique } from "./historique.entite";
import { HistoriqueService } from "./historique.service";
import { HistoriqueController } from "./historique.controller";
import { Livre } from "../livre/livre.entite";
import { Utilisateur } from "../utilisateur/utilisateur.entite";

@Module({
  imports: [TypeOrmModule.forFeature([Historique,Livre,Utilisateur])],
  providers: [HistoriqueService],
  controllers: [HistoriqueController],
})
export class HistoriqueModule {}
