/* eslint-disable prettier/prettier */
import { Controller, Get, Param, Res, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import { join } from 'path';
import { existsSync } from 'fs';

@Controller('bibliotheque')
export class PublicController {
  @Get('chapitre/:filename')
  getPdf(@Param('filename') filename: string, @Res() res: Response) {
    const filePath = join(process.cwd(), 'uploads/chapitres', filename);
    if (!existsSync(filePath)) {
      throw new NotFoundException('Fichier PDF non trouvé');
    }
    res.sendFile(filePath);
  }

  @Get('audio/:filename')
  getAudio(@Param('filename') filename: string, @Res() res: Response) {
    const filePath = join(process.cwd(), 'uploads/audios', filename);
    if (!existsSync(filePath)) {
      throw new NotFoundException('Fichier audio non trouvé');
    }
    res.sendFile(filePath);
  }
}
