/* eslint-disable prettier/prettier */
import { Module } from "@nestjs/common";
import { EtatsController } from "./etats.controller";
import { EtatsService } from "./etats.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Livre } from "../livre/livre.entite";
import { Utilisateur } from "../utilisateur/utilisateur.entite";
import { Audio } from "../audio/audio.entite";
import { Page } from "../page/page.entite";
import { Recherche } from "../recherche/recherche.entite";
import { Lecture } from "../lecture/lecture.entite";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Livre,
      Utilisateur,
      Audio,
      Page,
      Recherche,
      Lecture,
    ]),
  ],
  controllers: [EtatsController],
  providers: [EtatsService],
})
export class EtatsModule {}