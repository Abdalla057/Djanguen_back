/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';
import { Livre } from '../livre/livre.entite';
import { Page } from '../page/page.entite';
import { Audio } from '../audio/audio.entite';
import { UpdateLivreDto } from '../livre/DTO/update-livre.dto';
import { existsSync } from 'fs';


import * as fs from 'fs/promises';
import * as path from 'path';
import { convert } from 'pdf-poppler';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Livre)
    private livreRepository: Repository<Livre>,

    @InjectRepository(Page)
    private pageRepository: Repository<Page>,

    @InjectRepository(Audio)
    private audioRepository: Repository<Audio>,
  ) {}

  // =========================
  // 1. Upload livre + cover
  // =========================
  async uploadLivreEtCover(
    titre: string,
    auteur: string,
    description: string,
    categorie: string,
    pdfFile: Express.Multer.File,
    coverFile: Express.Multer.File,
  ) {
    if (!pdfFile || !coverFile) {
      throw new BadRequestException('PDF ou couverture manquant');
    }

    const livre = await this.livreRepository.save({
      titre,
      auteur,
      description,
      categorie,
      fichierPdf: pdfFile.filename,
      cover: coverFile.filename,
    });
     console.log('✅ Livre ID:', livre.id);
     console.log('📄 PDF path:', pdfFile.path);
     console.log('📄 PDF existe:', existsSync(pdfFile.path));  

    await this.splitPdfIntoImages(pdfFile.path, livre);

    return livre;
  }

  // =========================
  // 2. PDF → images
  // =========================
  async splitPdfIntoImages(pdfPath: string, livre: Livre): Promise<void> {
    const outputDir = path.join(
      process.cwd(),
      'uploads',
      'pages',
      `${livre.id}`,
    );

    await fs.mkdir(outputDir, { recursive: true });

    const options = {
      format: 'jpeg',
      out_dir: outputDir,
      out_prefix: 'page',
      page: null,
    };

    try {
      await convert(pdfPath, options);
    } catch (error) {
      console.error('Erreur conversion PDF :', error);
      throw new Error('Échec conversion PDF');
    }

    const files = await fs.readdir(outputDir);

    const images = files
      .filter((f) => f.endsWith('.jpg') || f.endsWith('.jpeg'))
      .sort((a, b) => {
        const numA = parseInt(a.replace(/\D/g, '')) || 0;
        const numB = parseInt(b.replace(/\D/g, '')) || 0;
        return numA - numB;
      });

    if (!images.length) {
      throw new Error('Aucune page générée depuis le PDF');
    }

    // =========================
    // Création des pages
    // =========================
    for (let i = 0; i < images.length; i++) {
      await this.pageRepository.save({
        livre: { id: livre.id },
        numero: i + 1,
        imagePath: `pages/${livre.id}/${images[i]}`, // ✅ FIX IMPORTANT
      });
    }

    console.log(`✔ ${images.length} pages créées`);
  }

  // =========================
  // 3. Upload audio
  // =========================
  async uploadAudio(
    livreId: number,
    file: Express.Multer.File,
    pageDebut: number,
    pageFin: number,
  ) {
    const livre = await this.livreRepository.findOne({ where: { id: livreId } });
    if (!livre) throw new NotFoundException('Livre non trouvé');

    pageDebut = Number(pageDebut);
    pageFin = Number(pageFin);

    if (isNaN(pageDebut) || isNaN(pageFin)) {
      throw new BadRequestException('Pages invalides');
    }

    if (pageDebut < 1) pageDebut = 1;
    if (pageFin < pageDebut) pageFin = pageDebut;

    return this.audioRepository.save({
      livre,
      pageDebut,
      pageFin,
      fichierAudio: file.filename,
    });
  }

  // =========================
  // 4. Livre
  // =========================
  async getLivreById(id: number) {
    return this.livreRepository.findOne({ where: { id } });
  }

  async getAllLivres() {
    return this.livreRepository.find();
  }

  // =========================
  // 5. Pages
  // =========================
  async getPagesByLivre(livreId: number) {
    return this.pageRepository.find({
      where: { livre: { id: livreId } },
      order: { numero: 'ASC' },
    });
  }

  // =========================
  // 6. Audios
  // =========================
  async getAudiosByLivre(livreId: number) {
    return this.audioRepository.find({
      where: { livre: { id: livreId } },
      order: { pageDebut: 'ASC' },
    });
  }

  // =========================
  // 7. Audio par page
  // =========================
  async getAudioForPage(livreId: number, pageNum: number) {
    const audio = await this.audioRepository.findOne({
      where: {
        livre: { id: livreId },
        pageDebut: LessThanOrEqual(pageNum),
        pageFin: MoreThanOrEqual(pageNum),
      },
    });

    if (!audio) return null;

    return { fichierAudio: audio.fichierAudio };
  }

  // =========================
  // 8. Suppression
  // =========================
  async deleteLivre(livreId: number) {
    const livre = await this.livreRepository.findOne({ where: { id: livreId } });
    if (!livre) throw new NotFoundException('Livre non trouvé');

    await this.pageRepository.delete({ livre: { id: livreId } });
    await this.audioRepository.delete({ livre: { id: livreId } });
    await this.livreRepository.delete(livreId);

    const pdfPath = path.join(process.cwd(), 'uploads/pdf', livre.fichierPdf);
    const coverPath = path.join(process.cwd(), 'uploads/images', livre.cover);

    await fs.unlink(pdfPath).catch(() => {});
    await fs.unlink(coverPath).catch(() => {});

    return { message: 'Livre supprimé avec succès' };
  }

  // =========================
  // 9. Update livre
  // =========================
  async updateLivre(
    id: number,
    dto: UpdateLivreDto,
    pdfFile?: Express.Multer.File,
    coverFile?: Express.Multer.File,
  ) {
    const livre = await this.livreRepository.findOne({ where: { id } });
    if (!livre) throw new NotFoundException('Livre non trouvé');

    Object.assign(livre, dto);

    // PDF update
    if (pdfFile) {
      const oldPdfPath = path.join(process.cwd(), 'uploads/pdf', livre.fichierPdf);
      await fs.unlink(oldPdfPath).catch(() => {});

      await this.pageRepository.delete({ livre: { id } });

      livre.fichierPdf = pdfFile.filename;

      await this.splitPdfIntoImages(pdfFile.path, livre);
    }

    // Cover update
    if (coverFile) {
      const oldCoverPath = path.join(process.cwd(), 'uploads/images', livre.cover);
      await fs.unlink(oldCoverPath).catch(() => {});

      livre.cover = coverFile.filename;
    }

    return this.livreRepository.save(livre);
  }
}