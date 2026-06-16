/* eslint-disable prettier/prettier */

    import { Body, Controller, Get, Param, Patch, Delete, ParseIntPipe, Req, UseGuards, UseInterceptors, UploadedFile } from '@nestjs/common';

    import { UtilisateurService } from './utilisateur.service';

    import { UpdateUserDto } from '../auth/dto/update.dto';

    import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam, ApiBody } from '@nestjs/swagger';

    import { AuthGuard } from '@nestjs/passport';
    import { diskStorage } from 'multer';
    import { FileInterceptor } from '@nestjs/platform-express';
    import { extname } from 'path';

    @ApiTags('Utilisateur')
    @ApiBearerAuth('access-token')
    @Controller('utilisateur')

    export class UtilisateurController {

        constructor(private readonly utilisateurService: UtilisateurService) {}

        // ======================================================
        // LISTE DES UTILISATEURS
        // ======================================================

        @Get()
        @UseGuards(AuthGuard('jwt'))

        @ApiOperation({
            summary: 'Lister tous les utilisateurs',
        })

        @ApiResponse({
            status: 200,
            description: 'Liste des utilisateurs récupérée avec succès',
        })

        @ApiResponse({
            status: 401,
            description: 'Non autorisé',
        })

        findAll() {

            return this.utilisateurService.findAll();

        }

        // ======================================================
        // PROFIL UTILISATEUR CONNECTÉ
        // ======================================================

        @Get('me')
        @UseGuards(AuthGuard('jwt'))

        @ApiOperation({
            summary: 'Récupérer le profil de l’utilisateur connecté',
        })

        @ApiResponse({
            status: 200,
            description: 'Profil récupéré avec succès',
        })

        @ApiResponse({
            status: 401,
            description: 'Utilisateur non authentifié',
        })

        getProfile(@Req() req: { user: { id: number } }) {

            return this.utilisateurService.findByID(req.user.id);

        }

        // ======================================================
        // UTILISATEUR PAR ID
        // ======================================================

        @Get(':id')
        @UseGuards(AuthGuard('jwt'))

        @ApiOperation({
            summary: 'Récupérer un utilisateur par son ID',
        })

        @ApiParam({
            name: 'id',
            type: Number,
            description: 'ID utilisateur',
        })

        @ApiResponse({
            status: 200,
            description: 'Utilisateur trouvé',
        })

        @ApiResponse({
            status: 404,
            description: 'Utilisateur non trouvé',
        })

        getUser(@Param('id', ParseIntPipe) id: number) {

            return this.utilisateurService.findByID(id);

        }

        // ======================================================
        // MODIFIER UTILISATEUR
        // ======================================================

        @Patch(':id')
        @UseGuards(AuthGuard('jwt'))

        @ApiOperation({
            summary: 'Modifier un utilisateur',
        })

        @ApiParam({
            name: 'id',
            type: Number,
            description: 'ID utilisateur',
        })

        @ApiBody({
            type: UpdateUserDto,
        })

        @ApiResponse({
            status: 200,
            description: 'Utilisateur modifié avec succès',
        })

        @ApiResponse({
            status: 404,
            description: 'Utilisateur introuvable',
        })

        updateUser(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateUserDto) {

            return this.utilisateurService.update(id, dto);

        }

        // ======================================================
        // SUPPRIMER UTILISATEUR
        // ======================================================

        @Delete(':id')
        @UseGuards(AuthGuard('jwt'))

        @ApiOperation({
            summary: 'Supprimer un utilisateur',
        })

        @ApiParam({
            name: 'id',
            type: Number,
            description: 'ID utilisateur',
        })

        @ApiResponse({
            status: 200,
            description: 'Utilisateur supprimé avec succès',
        })

        @ApiResponse({
            status: 404,
            description: 'Utilisateur introuvable',
        })

        deleteUser(@Param('id', ParseIntPipe) id: number) {

            return this.utilisateurService.remove(id);

        }
      @Patch(':id/avatar')
      @UseGuards(AuthGuard('jwt'))
      @UseInterceptors(FileInterceptor('avatar', {
          storage: diskStorage({
          destination: './uploads/avatars',
          filename: (req, file, cb) => {
          const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `avatar-${unique}${extname(file.originalname)}`);
        },
       }),
     }))
  uploadAvatar(
  @Param('id', ParseIntPipe) id: number,
  @UploadedFile() file: Express.Multer.File,
) {
  return this.utilisateurService.updateAvatar(id, file.filename);
}

}