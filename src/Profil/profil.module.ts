/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Profil } from './profil.entite';
import { ProfilService } from './profil.service';


@Module({
  imports: [TypeOrmModule.forFeature([Profil])],
  providers: [ProfilService],
  exports: [ProfilService],
})
export class ProfilModule {}
