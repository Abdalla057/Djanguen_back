/* eslint-disable prettier/prettier */
import {
  Controller, Post, Delete, Patch, Get,
  Param, Body, UploadedFile, UploadedFiles,
  UseInterceptors, BadRequestException,
} from '@nestjs/common';
import { FileInterceptor, FileFieldsInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ApiTags, ApiParam, ApiConsumes, ApiBearerAuth } from '@nestjs/swagger';
import { IsString, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { AdminService } from './admin.service';

// ─────────────────────────────────────────────
// DTOs
// ─────────────────────────────────────────────

class CreateLivreBodyDto {
  @IsString() titre!:       string;
  @IsString() auteur!:      string;
  @IsString() description!: string;
  @IsString() categorie!:   string;
}

class UpdateLivreBodyDto {
  @IsString() titre?:       string;
  @IsString() auteur?:      string;
  @IsString() description?: string;
  @IsString() categorie?:   string;
  @IsString() tag?:         string;
}

class CreateAudioBodyDto {
  @Type(() => Number) @IsNumber() @Min(1) pageDebut!: number;
  @Type(() => Number) @IsNumber() @Min(1) pageFin!:   number;
}

// ─────────────────────────────────────────────
// Contrôleur
// ─────────────────────────────────────────────

@ApiTags('Admin')
@ApiBearerAuth('access-token')
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  // ── PING ──────────────────────────────────
  @Get('ping')
  getPing() {
    return { message: 'Serveur actif' };
  }

  // ── CREATE LIVRE (PDF + COVER) ────────────
  @Post('livre')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileFieldsInterceptor(
      [{ name: 'pdf', maxCount: 1 }, { name: 'cover', maxCount: 1 }],
      {
        storage: diskStorage({
          destination: (req, file, cb) => {
            cb(null, file.fieldname === 'pdf' ? './uploads/pdf' : './uploads/images');
          },
          filename: (req, file, cb) => {
            const ext = extname(file.originalname);
            cb(null, `${file.fieldname}-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
          },
        }),
      },
    ),
  )
  async createLivre(
    @UploadedFiles() files: { pdf?: Express.Multer.File[]; cover?: Express.Multer.File[] },
    @Body() dto: CreateLivreBodyDto,
  ) {
    const pdf   = files?.pdf?.[0];
    const cover = files?.cover?.[0];

    if (!pdf)   throw new BadRequestException('PDF manquant');
    if (!cover) throw new BadRequestException('Cover manquante');

    return this.adminService.uploadLivreEtCover(
      dto.titre,
      dto.auteur,
      dto.description,
      dto.categorie,
      pdf,
      cover,
    );
  }

  // ── UPLOAD AUDIO ──────────────────────────
  @Post('audio/:livreId')
  @ApiParam({ name: 'livreId' })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/audio',
        filename: (req, file, cb) => {
          cb(null, `audio-${Date.now()}-${file.originalname}`);
        },
      }),
    }),
  )
  async uploadAudio(
    @UploadedFile() file: Express.Multer.File,
    @Param('livreId') livreId: string,
    @Body() dto: CreateAudioBodyDto,
  ) {
    if (!file) throw new BadRequestException('Audio manquant');
    return this.adminService.uploadAudio(Number(livreId), file, dto.pageDebut, dto.pageFin);
  }

  // ── GET LIVRE ─────────────────────────────
  @Get('livre/:id')
  getLivre(@Param('id') id: string) {
    return this.adminService.getLivreById(Number(id));
  }

  // ── LIST LIVRES ───────────────────────────
  @Get('livre')
  getAll() {
    return this.adminService.getAllLivres();
  }

  // ── PAGES LIVRE ───────────────────────────
  @Get('livre/:id/pages')
  getPages(@Param('id') id: string) {
    return this.adminService.getPagesByLivre(Number(id));
  }

  // ── AUDIOS LIVRE ──────────────────────────
  @Get('livre/:id/audios')
  getAudios(@Param('id') id: string) {
    return this.adminService.getAudiosByLivre(Number(id));
  }

  // ── AUDIO PAR PAGE ────────────────────────
  @Get('livre/:id/page/:num/audio')
  getAudioByPage(
    @Param('id')  id:  string,
    @Param('num') num: string,
  ) {
    return this.adminService.getAudioForPage(Number(id), Number(num));
  }

  // ── DELETE LIVRE ──────────────────────────
  @Delete('livre/:id')
  deleteLivre(@Param('id') id: string) {
    return this.adminService.deleteLivre(Number(id));
  }

  // ── UPDATE LIVRE ──────────────────────────
  @Patch('livre/:id')
  updateLivre(
    @Param('id') id: string,
    @Body() dto: UpdateLivreBodyDto,
  ) {
    return this.adminService.updateLivre(Number(id), dto);
  }
}