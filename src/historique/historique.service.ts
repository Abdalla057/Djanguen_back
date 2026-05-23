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
     🔥 Créer ou mettre à jour une entrée d’historique
  ===================================================== */
  async saveOrUpdate(dto: SaveHistoriqueDto): Promise<Historique> {
    const { utilisateurId, livreId, dernierePage, derniereAudio } = dto;

    // ✅ Vérifier si l'entrée existe déjà
    let entry = await this.historiqueRepository.findOne({
      where: {
         utilisateurId,
         livre: { id: livreId } },
         relations: ["livre"],
    });

    if (entry) {
      entry.dernierePage = dernierePage;
      entry.derniereAudio = derniereAudio;
      return this.historiqueRepository.save(entry);
    }

    // ✅ Récupérer le livre pour la relation
    const livre = await this.livreRepository.findOne({ where: { id: livreId } });
    if (!livre) {
      throw new NotFoundException(`Livre avec ID ${livreId} non trouvé`);
    }

    // ✅ Créer une nouvelle entrée historique
    entry = this.historiqueRepository.create({
      utilisateurId,
      livre,           // uniquement la relation
      dernierePage,
      derniereAudio,
    });

    return this.historiqueRepository.save(entry);
  }

  /* =====================================================
     📚 Récupérer l’historique complet d’un utilisateur
  ===================================================== */
  async getHistoriqueByUser(utilisateurId: number): Promise<Historique[]> {
    return this.historiqueRepository.find({
      where: { utilisateurId },
      order: { updatedAt: "DESC" },
      relations: ["livre"],
    });
  }

  /* =====================================================
     🗑 Supprimer une entrée
  ===================================================== */
  async delete(id: number): Promise<void> {
    await this.historiqueRepository.delete(id);
  }

  /* =====================================================
     📖 Récupérer la dernière progression d’un livre
  ===================================================== */
  async getLastBookProgress(
    utilisateurId: number,
    livreId: number
  ): Promise<Historique | null> {
    return this.historiqueRepository.findOne({
      where: { utilisateurId, livre: { id: livreId } },
      order: { updatedAt: "DESC" },
      relations: ["livre"],
    });
  }
}
