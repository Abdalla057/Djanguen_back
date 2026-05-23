/* eslint-disable prettier/prettier */
// src/audio/audio.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from "@nestjs/typeorm";
import { Audio } from './audio.entite';
import { Page } from '../page/page.entite';

import { AudioController } from './audio.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Audio, Page])],
  providers: [],
  controllers: [AudioController],
})
export class AudioModule {}
