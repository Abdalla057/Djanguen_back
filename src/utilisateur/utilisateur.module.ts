/* eslint-disable prettier/prettier */
import { Module, forwardRef } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { MulterModule } from "@nestjs/platform-express";

import { Utilisateur } from "../utilisateur/utilisateur.entite";
import { UtilisateurService } from "../utilisateur/utilisateur.service";
import { UtilisateurController } from "../utilisateur/utilisateur.controller";
import { ProfilModule } from "../Profil/profil.module";

@Module({
  imports: [
    TypeOrmModule.forFeature([Utilisateur]),
    MulterModule.register({ dest: "./uploads/avatars" }),
    forwardRef(() => ProfilModule), // ← évite la dépendance circulaire
  ],
  controllers: [UtilisateurController],
  providers: [UtilisateurService],
  exports: [UtilisateurService],
})
export class UtilisateurModule {}