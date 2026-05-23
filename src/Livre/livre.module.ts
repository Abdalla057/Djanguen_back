/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Livre } from '../livre/livre.entite';
import { Audio } from '../audio/audio.entite';
import { Page } from '../page/page.entite';



@Module({
  imports: [TypeOrmModule.forFeature([Livre, Audio, Page])],
  controllers: [],
  
    // Injection de AdminService
})
export class LivreModule {}
