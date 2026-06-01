/* eslint-disable prettier/prettier */
import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Page } from './page.entite';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';

@ApiTags('Pages')
@Controller('pages')
export class PageController {
  constructor(
    @InjectRepository(Page)
    private readonly repo: Repository<Page>,
  ) {}

  // =========================
  // PAGES PAR LIVRE
  // =========================
  @Get('livre/:livreId')
  @ApiOperation({ summary: 'Récupérer toutes les pages d’un livre' })
  @ApiParam({ name: 'livreId', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Liste des pages du livre récupérée avec succès',
    type: Page,
    isArray: true,
  })
  async findByLivre(
    @Param('livreId', ParseIntPipe) livreId: number,
  ) {
    return this.repo.find({
      where: {
        livre: { id: livreId },
      },
      order: {
        numero: 'ASC', // 🔥 IMPORTANT: ordre correct des pages
      },
    });
  }
}