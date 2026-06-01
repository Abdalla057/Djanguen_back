/* eslint-disable prettier/prettier */
import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Audio } from './audio.entite';

import { ApiTags } from '@nestjs/swagger';

@ApiTags('Audio')
@Controller('audios')
export class AudioController {
  constructor(
    @InjectRepository(Audio)
    private readonly repo: Repository<Audio>,
  ) {}

  // =========================
  // AUDIOS PAR LIVRE
  // =========================
  @Get('livre/:livreId')
  async findByLivre(
    @Param('livreId', ParseIntPipe) livreId: number,
  ) {
    return this.repo.find({
      where: {
        livre: { id: livreId }, // ✅ FIX IMPORTANT
      },
    });
  }

  // =========================
  // AUDIO PAR PAGE
  // =========================
  @Get('page/:pageId')
  async findByPage(
    @Param('pageId', ParseIntPipe) pageId: number,
  ) {
    return this.repo
      .createQueryBuilder('audio')
      .where(':page BETWEEN audio.pageDebut AND audio.pageFin', {
        page: pageId,
      })
      .getOne();
  }
}