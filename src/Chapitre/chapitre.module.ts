/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { ChapitreService } from './chapitre.service';
import { AdminService } from 'src/admin/admin.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminController } from 'src/admin/admin.controller';
import { Chapitre } from 'src/Chapitre/Chapitre.entite';

@Module({
  imports: [TypeOrmModule.forFeature([Chapitre])],
  controllers: [AdminController],
  providers: [ChapitreService, AdminService],
})
export class ChapitreModule {}
