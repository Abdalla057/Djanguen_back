/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { Admin } from './admin.entite';
import { Livre } from 'src/Livre/Livre.entite';
import { Chapitre } from 'src/Chapitre/Chapitre.entite';
import { Audio } from 'src/Audio/Audio.entite';

@Module({
  imports: [
    TypeOrmModule.forFeature([Admin, Livre, Chapitre, Audio]) // ✅ Inclure toutes les entités utilisées
  ],
  providers: [AdminService],
  controllers: [AdminController],
  exports: [AdminService], // ✅ Exporter AdminService pour qu'il soit utilisable ailleurs (ex. AuthModule)
})
export class AdminModule {}
