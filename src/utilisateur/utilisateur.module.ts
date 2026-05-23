/* eslint-disable prettier/prettier */
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Utilisateur } from "../utilisateur/utilisateur.entite";
import { UtilisateurService } from "../utilisateur/utilisateur.service";
import { UtilisateurController } from "../utilisateur/utilisateur.controller";
@Module({
  imports: [TypeOrmModule.forFeature([Utilisateur])], 
  controllers: [UtilisateurController],
  exports: [UtilisateurService],
  providers: [UtilisateurService],

})
export class UtilisateurModule {}
