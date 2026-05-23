/* eslint-disable prettier/prettier */
import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';

import { HistoriqueService } from './historique.service';
import { SaveHistoriqueDto } from './historique.dto';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('Historique Lecture')
@Controller('lecture')
export class HistoriqueController {
  constructor(private readonly service: HistoriqueService) {}

  /* =====================================================
     🔥 TRACK lecture
  ===================================================== */
  @Post('historique')
  @ApiOperation({ summary: 'Créer ou mettre à jour la progression de lecture' })
  @ApiBody({ type: SaveHistoriqueDto })
  @ApiResponse({ status: 201, description: 'Historique sauvegardé avec succès' })
  async track(@Body() dto: SaveHistoriqueDto) {
    return await this.service.saveOrUpdate(dto);
  }

  /* =====================================================
     📚 HISTORIQUE UTILISATEUR
  ===================================================== */
  @Get('historique/:userId')
  @ApiOperation({ summary: 'Récupérer tout l’historique d’un utilisateur' })
  @ApiParam({ name: 'userId', type: Number })
  @ApiResponse({ status: 200, description: 'Historique utilisateur récupéré' })
  async getByUser(@Param('userId', ParseIntPipe) userId: number) {
    return await this.service.getHistoriqueByUser(userId);
  }

  /* =====================================================
     📖 DERNIÈRE PROGRESSION LIVRE
  ===================================================== */
  @Get('historique/:userId/:livreId')
  @ApiOperation({ summary: 'Récupérer la dernière progression d’un livre' })
  @ApiParam({ name: 'userId', type: Number })
  @ApiParam({ name: 'livreId', type: Number })
  @ApiResponse({ status: 200, description: 'Progression trouvée' })
  async getLastProgress(
    @Param('userId') userId: string,
    @Param('livreId') livreId: string,
  ) {
    return await this.service.getLastBookProgress(+userId, +livreId);
  }

  /* =====================================================
     🗑️ SUPPRESSION HISTORIQUE
  ===================================================== */
  @Delete('historique/:id')
  @ApiOperation({ summary: 'Supprimer une entrée d’historique' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Historique supprimé' })
  delete(@Param('id') id: string) {
    return this.service.delete(+id);
  }
}