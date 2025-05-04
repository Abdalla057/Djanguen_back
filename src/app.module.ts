/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminModule } from 'src/admin/admin.module';

import { Admin } from './admin/admin.entite';
import { Livre } from './Livre/Livre.entite';
import { Chapitre } from './Chapitre/Chapitre.entite';
import { Audio } from './Audio/Audio.entite';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'ba',
      entities: [Admin, Livre, Chapitre, Audio],
      synchronize: false, // ⚠️ à désactiver en production
    }),
    AdminModule,
    AuthModule
  ],
})
export class AppModule {}
