/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';


import { AppController } from './app.controller';
import { AppService } from './app.service';

import { Admin } from './admin/admin.entite';
import { Audio } from './audio/audio.entite';
import { Historique } from './historique/historique.entite';
import { Livre } from './livre/livre.entite';
import { Page } from './page/page.entite';
import { Utilisateur } from './utilisateur/utilisateur.entite';
import { Profil } from './Profil/profil.entite';

import { AdminModule } from './admin/admin.module';
import { AudioModule } from './audio/audio.module';
import { AuthModule } from './auth/auth.module';
import { HistoriqueModule } from './historique/historique.module';
import { LivreModule } from './livre/livre.module';
import { PageModule } from './page/page.module';
import { UtilisateurModule } from './utilisateur/utilisateur.module';
import { ProfilModule } from './Profil/profil.module';
//derniere mise a jour
import { LectureModule } from './lecture/lecture.module';
import { RechercheModule } from './recherche/recherche.module';
import {WebsocketModule} from "./webSocket/websocket.module";
import { EtatsModule } from './etats/etats.module';

import { UtilisateurService } from './utilisateur/utilisateur.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    ScheduleModule.forRoot(),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',

             host: configService.get('DB_HOST'),

             port: Number(configService.get('DB_PORT')) || 5432,

             username: configService.get('DB_USERNAME'),

             password: configService.get('DB_PASSWORD'),

             database: configService.get('DB_NAME'),

             autoLoadEntities: true,

             synchronize: true,

        entities: [
               Admin,
               Audio,
               Historique,
               Livre,
               Page,
               Utilisateur,
               Profil,
           ],
        }),
      }),

         AdminModule,
         AudioModule,
         AuthModule,
         HistoriqueModule,
         LivreModule,
         PageModule,
         UtilisateurModule,
         ProfilModule,
      WebsocketModule,
      EtatsModule,
      LectureModule,
      RechercheModule,
    ],

     controllers: [AppController],

      providers: [AppService],
   })
  export class AppModule {
     constructor(
         private readonly utilisateurService: UtilisateurService,
    ) {}

  // =============================
  // CREATION AUTO ADMIN
  // =============================
  async onModuleInit() {
    await this.utilisateurService.createDefaultAdmin();
  }
}