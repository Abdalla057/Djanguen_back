/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { Historique } from "./historique.entite";
import { Livre } from "../livre/livre.entite";
import { SaveHistoriqueDto } from "./historique.dto";

@Injectable()
export class HistoriqueService {
  constructor(
    @InjectRepository(Historique)
    private readonly historiqueRepository: Repository<Historique>,

    @InjectRepository(Livre)
    private readonly livreRepository: Repository<Livre>,
  ) {}

  /* =====================================================
     🔥 CREATE / UPDATE HISTORIQUE
  ===================================================== */
  async saveOrUpdate(dto: SaveHistoriqueDto): Promise<Historique> {
    const { utilisateurId, livreId, dernierePage, derniereAudio } = dto;

    let entry = await this.historiqueRepository.findOne({
      where: {
        utilisateurId,
        livre: { id: livreId },
      },
      relations: ["livre"],
    });

    if (entry) {
      entry.dernierePage = dernierePage;
      entry.derniereAudio = derniereAudio;

      return await this.historiqueRepository.save(entry);
    }

    const livre = await this.livreRepository.findOne({
      where: { id: livreId },
    });

    if (!livre) {
      throw new NotFoundException(
        `Livre avec ID ${livreId} non trouvé`,
      );
    }

    entry = this.historiqueRepository.create({
      utilisateurId,
      livre,
      dernierePage,
      derniereAudio,
    });

    return await this.historiqueRepository.save(entry);
  }

  /* =====================================================
     📚 HISTORIQUE USER
  ===================================================== */
  async getHistoriqueByUser(utilisateurId: number): Promise<Historique[]> {
    return await this.historiqueRepository.find({
      where: { utilisateurId },
      relations: ["livre"],
      order: { updatedAt: "DESC" },
    });
  }

  /* =====================================================
     📖 LAST PROGRESS
  ===================================================== */
  async getLastBookProgress(
    utilisateurId: number,
    livreId: number,
  ): Promise<Historique | null> {
    return await this.historiqueRepository.findOne({
      where: {
        utilisateurId,
        livre: { id: livreId },
      },
      relations: ["livre"],
    });
  }

  /* =====================================================
     ▶️ REPRENDRE LECTURE
  ===================================================== */
  async reprendreLecture(
    utilisateurId: number,
    livreId: number,
  ): Promise<{
    livreId: number;
    titreLivre: string;
    utilisateur: {
      id: number;
      avatar: string | null;
    };
    dernierePage: number;
    derniereAudio: number;
    updatedAt: Date;
  }> {
    const historique = await this.historiqueRepository.findOne({
      where: {
        utilisateurId,
        livre: { id: livreId },
      },
      relations: ["livre", "utilisateur", "profil"],
    });

    if (!historique) {
      throw new NotFoundException(
        "Aucun historique trouvé pour ce livre",
      );
    }

    return {
      livreId: historique.livre.id,
      titreLivre: historique.livre.titre,

      utilisateur: {
        id: historique.utilisateur.id,
        avatar: historique.profil?.avatar ?? null,
      },

      dernierePage: historique.dernierePage,
      derniereAudio: historique.derniereAudio,
      updatedAt: historique.updatedAt,
    };
  }

  /* =====================================================
     🗑 DELETE
  ===================================================== */
  async delete(id: number): Promise<void> {
    const historique = await this.historiqueRepository.findOne({
      where: { id },
    });

    if (!historique) {
      throw new NotFoundException(
        `Historique ${id} introuvable`,
      );
    }

    await this.historiqueRepository.remove(historique);
  }
}