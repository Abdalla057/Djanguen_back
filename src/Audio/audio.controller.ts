/* eslint-disable prettier/prettier */
import { Controller, Get, Param } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Audio } from './audio.entite';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';

@ApiTags('Audio')
@Controller('audios')
export class AudioController {
  constructor(
    @InjectRepository(Audio)
    private repo: Repository<Audio>,
  ) {}

  // =========================
  // AUDIOS PAR LIVRE
  // =========================
  @Get('livre/:livreId')
  @ApiOperation({ summary: 'Récupérer tous les audios d’un livre' })
  @ApiParam({ name: 'livreId', type: Number })
  @ApiResponse({ status: 200, description: 'Liste des audios du livre' })
  findByLivre(@Param('livreId') livreId: number) {
    return this.repo.find({
      where: { livre: { id: livreId } },
    });
  }

  // =========================
  // AUDIO PAR PAGE
  // =========================
  @Get('page/:pageId')
  @ApiOperation({ summary: 'Récupérer l’audio correspondant à une page' })
  @ApiParam({ name: 'pageId', type: Number })
  @ApiResponse({ status: 200, description: 'Audio trouvé pour la page' })
  @ApiResponse({ status: 404, description: 'Aucun audio trouvé' })
  async findAudioByPage(@Param('pageId') pageId: number) {
    const pageNumber = Number(pageId);

    return this.repo
      .createQueryBuilder('audio')
      .where(':page BETWEEN audio.pageDebut AND audio.pageFin', {
        page: pageNumber,
      })
      .getOne();
  }
}