/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Admin } from '../admin/admin.entite';
import { Livre } from '../livre/livre.entite';
import { Audio } from '../audio/audio.entite'; // ✅
import { Page } from '../page/page.entite'; // ✅

import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Admin,
      Livre,
      Audio,
      Page, // ✅ AJOUTÉ ICI
    ]),
  ],
  providers: [AdminService],
  exports: [AdminService],
  controllers: [AdminController],
})
export class AdminModule {}