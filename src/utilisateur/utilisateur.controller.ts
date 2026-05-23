/* eslint-disable prettier/prettier */
import {Body,Controller,Get,Param,Patch,Delete,ParseIntPipe,Req,UseGuards,} from '@nestjs/common';

import { UtilisateurService } from './utilisateur.service';
import { UpdateUserDto } from '../auth/dto/update.dto';


import { ApiTags,ApiOperation,ApiResponse,ApiBearerAuth,ApiParam,ApiBody} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';


@ApiTags('Utilisateur')
@ApiBearerAuth('access-token')
@Controller('utilisateur')

export class UtilisateurController {
  constructor(
    private readonly utilisateurService: UtilisateurService,
  ) {}

  // =============================
  // LISTE UTILISATEURS
  // =============================
  @Get()
  @ApiOperation({ summary: 'Lister tous les utilisateurs' })
  @ApiResponse({ status: 200, description: 'Liste des utilisateurs récupérée avec succès' })
  findAll() {
    return this.utilisateurService.findAll();
  }

  // =============================
  // PROFIL CONNECTÉ
  // =============================
 
  @Get('me')
 @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Récupérer le profil utilisateur connecté' })
  @ApiResponse({ status: 200, description: 'Profil utilisateur retourné avec succès' })
  @ApiResponse({ status: 401, description: 'Non authentifié' })
  getProfile(@Req() req: { user: { id: number } }) {
    console.log('UtilisateurController - getProfile - req.user.id:', req.user.id);
    return this.utilisateurService.findByID(req.user.id);
  }

  // =============================
  // UTILISATEUR PAR ID
  // =============================
  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un utilisateur par ID' })
  @ApiParam({ name: 'id', type: Number, description: 'ID utilisateur' })
  @ApiResponse({ status: 200, description: 'Utilisateur trouvé' })
  @ApiResponse({ status: 404, description: 'Utilisateur non trouvé' })
  getUser(@Param('id', ParseIntPipe) id: number) {
    return this.utilisateurService.findByID(id);
  }

  // =============================
  // UPDATE UTILISATEUR
  // =============================
  @Patch(':id')
  @ApiOperation({ summary: 'Modifier un utilisateur' })
  @ApiParam({ name: 'id', type: Number, description: 'ID utilisateur' })
  @ApiBody({ type: UpdateUserDto })
  @ApiResponse({ status: 200, description: 'Utilisateur mis à jour avec succès' })
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
  ) {
    return this.utilisateurService.update(id, dto);
  }

  // =============================
  // DELETE UTILISATEUR
  // =============================
  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un utilisateur' })
  @ApiParam({ name: 'id', type: Number, description: 'ID utilisateur' })
  @ApiResponse({ status: 200, description: 'Utilisateur supprimé avec succès' })
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.utilisateurService.remove(id);
  }
}