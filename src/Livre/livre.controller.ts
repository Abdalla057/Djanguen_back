/* eslint-disable prettier/prettier */
import { Controller, Get } from '@nestjs/common';
import { AdminService } from '../admin/admin.service';
import { Livre } from './livre.entite';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';

@ApiTags('Livres')
@Controller('livres')
export class LivreController {
  constructor(private readonly adminService: AdminService) {}

  // =========================
  // LISTE DES LIVRES
  // =========================
  @Get()
  @ApiOperation({ summary: 'Récupérer tous les livres' })
  @ApiResponse({
    status: 200,
    description: 'Liste des livres récupérée avec succès',
    type: Livre,
    isArray: true,
  })
  async getAllLivres(): Promise<Livre[]> {
    return await this.adminService.getAllLivres();
  }
}