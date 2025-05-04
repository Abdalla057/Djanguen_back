/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AdminController } from 'src/admin/admin.controller';
import { LivreService } from './livre.service';
import { AdminService } from 'src/admin/admin.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Livre } from 'src/Livre/Livre.entite';
import { Admin } from 'src/admin/admin.entite';
import { Chapitre } from 'src/Chapitre/Chapitre.entite';
import { Audio } from 'src/Audio/Audio.entite';

@Module({
  imports: [TypeOrmModule.forFeature([Livre, Admin, Chapitre, Audio])],
  controllers: [AdminController],
  providers: [LivreService, AdminService],  // Injection de AdminService
})
export class LivreModule {}
