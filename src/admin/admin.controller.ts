/* eslint-disable prettier/prettier */
import {
  Controller, Post, Delete, Patch, Get, Param, Body,
  UploadedFile, UploadedFiles, UseInterceptors,
  BadRequestException, NotFoundException,
} from '@nestjs/common';

import { FileInterceptor, FileFieldsInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

import { AdminService } from './admin.service';
import { CreateAudioDto } from '../audio/DTO/audio.dto';
import { CreateLivreDto } from '../livre/DTO/livre.dto';
import { UpdateLivreDto } from '../livre/DTO/update-livre.dto';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiConsumes,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('Admin')
@ApiBearerAuth('access-token')
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  // =========================
  // PING
  // =========================
  @Get('ping')
  @ApiOperation({ summary: 'Tester le serveur' })
  @ApiResponse({ status: 200, description: 'Serveur actif' })
  getPing() {
    return { message: 'Serveur actif' };
  }

  // =========================
  // AJOUT LIVRE + PDF + COVER
  // =========================
  @Post('livre')
  @ApiOperation({ summary: 'Créer un livre avec PDF et image de couverture' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ status: 201, description: 'Livre créé avec succès' })
  @ApiResponse({ status: 400, description: 'Fichiers manquants' })
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'pdf', maxCount: 1 },
        { name: 'cover', maxCount: 1 },
      ],
      {
        storage: diskStorage({
          destination: (req, file, cb) => {
            if (file.fieldname === 'pdf') cb(null, './uploads/pdf');
            else if (file.fieldname === 'cover') cb(null, './uploads/images');
          },
          filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
            const ext = extname(file.originalname);
            const prefix = file.fieldname === 'pdf' ? 'pdf-' : 'cover-';
            cb(null, prefix + uniqueSuffix + ext);
          },
        }),
      },
    ),
  )
  uploadLivreEtCover(
    @UploadedFiles()
    files: { pdf?: Express.Multer.File[]; cover?: Express.Multer.File[] },
    @Body() dto: CreateLivreDto,
  ) {
    const pdfFile = files?.pdf?.[0];
    const coverFile = files?.cover?.[0];

    if (!pdfFile) throw new BadRequestException('PDF manquant');
    if (!coverFile) throw new BadRequestException('Image de couverture manquante');

    return this.adminService.uploadLivreEtCover(
      dto.titre,
      dto.auteur,
      dto.description,
      dto.categorie,
      pdfFile,
      coverFile,
    );
  }

  // =========================
  // UPLOAD AUDIO
  // =========================
  @Post('upload-audio/:livreId')
  @ApiOperation({ summary: 'Uploader un audio pour un livre' })
  @ApiParam({ name: 'livreId', type: Number })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/audio',
        filename: (req, file, cb) =>
          cb(null, Date.now() + '-' + file.originalname),
      }),
    }),
  )
  async uploadAudio(
    @UploadedFile() file: Express.Multer.File,
    @Param('livreId') livreIdParam: string,
    @Body() dto: CreateAudioDto,
  ) {
    const livreId = parseInt(livreIdParam, 10);
    if (isNaN(livreId)) throw new BadRequestException(`ID invalide`);

    if (!file) throw new BadRequestException('Aucun fichier audio reçu');

    return this.adminService.uploadAudio(
      livreId,
      file,
      dto.pageDebut,
      dto.pageFin,
    );
  }

  // =========================
  // GET LIVRE BY ID
  // =========================
  @Get('livre/:id')
  @ApiOperation({ summary: 'Récupérer un livre par ID' })
  @ApiParam({ name: 'id', type: Number })
  async getLivreById(@Param('id') id: string) {
    const livreId = parseInt(id, 10);
    if (isNaN(livreId)) throw new BadRequestException('ID invalide');

    const livre = await this.adminService.getLivreById(livreId);
    if (!livre) throw new NotFoundException('Livre introuvable');

    return livre;
  }

  // =========================
  // PAGES LIVRE
  // =========================
  @Get('livre/:id/pages')
  @ApiOperation({ summary: 'Lister les pages d’un livre' })
  async getPagesByLivre(@Param('id') id: string) {
    const livreId = parseInt(id, 10);
    if (isNaN(livreId)) throw new BadRequestException('ID invalide');

    return this.adminService.getPagesByLivre(livreId);
  }

  // =========================
  // AUDIOS LIVRE
  // =========================
  @Get('livre/:id/audios')
  @ApiOperation({ summary: 'Lister les audios d’un livre' })
  async getAudiosByLivre(@Param('id') id: string) {
    const livreId = parseInt(id, 10);
    if (isNaN(livreId)) throw new BadRequestException('ID invalide');

    return this.adminService.getAudiosByLivre(livreId);
  }

  // =========================
  // AUDIO PAR PAGE
  // =========================
  @Get('livre/:id/page/:num/audio')
  @ApiOperation({ summary: 'Récupérer l’audio d’une page' })
  @ApiParam({ name: 'id', type: Number })
  @ApiParam({ name: 'num', type: Number })
  async getAudioForPage(
    @Param('id') livreId: string,
    @Param('num') pageNum: string,
  ) {
    const livreIdNum = parseInt(livreId, 10);
    const num = parseInt(pageNum, 10);

    if (isNaN(livreIdNum) || isNaN(num)) {
      throw new BadRequestException('Paramètre invalide');
    }

    const audioData = await this.adminService.getAudioForPage(livreIdNum, num);

    if (!audioData) {
      throw new NotFoundException('Audio introuvable');
    }

    return { fichierAudio: audioData.fichierAudio };
  }

  // =========================
  // DELETE LIVRE
  // =========================
  @Delete('livre/:id')
  @ApiOperation({ summary: 'Supprimer un livre' })
  async deleteLivre(@Param('id') id: string) {
    const livreId = parseInt(id, 10);
    if (isNaN(livreId)) throw new BadRequestException('ID invalide');

    return this.adminService.deleteLivre(livreId);
  }

  // =========================
  // UPDATE LIVRE
  // =========================
  @Patch('livre/:id')
  @ApiOperation({ summary: 'Modifier un livre' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'pdfFile', maxCount: 1 },
        { name: 'cover', maxCount: 1 },
      ],
      {
        storage: diskStorage({
          destination: (req, file, cb) => {
            if (file.fieldname === 'pdfFile') cb(null, './uploads/pdf');
            else if (file.fieldname === 'cover') cb(null, './uploads/images');
          },
          filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
            const ext = extname(file.originalname);
            const prefix = file.fieldname === 'pdfFile' ? 'pdf-' : 'cover-';
            cb(null, prefix + uniqueSuffix + ext);
          },
        }),
      },
    ),
  )
  async updateLivre(
    @Param('id') id: string,
    @Body() updateLivreDto: UpdateLivreDto,
    @UploadedFiles()
    files: { pdfFile?: Express.Multer.File[]; cover?: Express.Multer.File[] },
  ) {
    const livreId = parseInt(id, 10);
    if (isNaN(livreId)) throw new BadRequestException('ID invalide');

    const pdfFile = files?.pdfFile?.[0];
    const coverFile = files?.cover?.[0];

    return this.adminService.updateLivre(
      livreId,
      updateLivreDto,
      pdfFile,
      coverFile,
    );
  }

  // =========================
  // LISTE LIVRES
  // =========================
  @Get('livre')
  @ApiOperation({ summary: 'Lister tous les livres' })
  getAllLivres() {
    return this.adminService.getAllLivres();
  }
}