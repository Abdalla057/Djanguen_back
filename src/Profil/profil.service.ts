/* eslint-disable prettier/prettier */
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Profil } from './profil.entite';
import { Utilisateur } from '../utilisateur/utilisateur.entite';

@Injectable()
export class ProfilService {
  constructor(
    @InjectRepository(Profil)
    private readonly profilRepository: Repository<Profil>,
  ) {}

  // =========================================================
  // CREER UN PROFIL POUR UN UTILISATEUR
  // =========================================================
  async createForUser(
    utilisateurId: string,
    pseudo: string,
  ): Promise<Profil> {
    // Vérification pseudo
    if (!pseudo || pseudo.trim() === '') {
      throw new BadRequestException(
        'Le pseudo est obligatoire',
      );
    }

    // Vérifier si profil existe déjà
    const existingProfil =
      await this.profilRepository.findOne({
        where: {
          utilisateur: {
            id: Number(utilisateurId),
          },
        },
      });

    if (existingProfil) {
      return existingProfil;
    }

    // Création profil
    const profil = this.profilRepository.create({
      pseudo,
      avatar: '',
      bio: '',
      totalLivresLus: 0,

      utilisateur: {
        id: Number(utilisateurId),
      } as Utilisateur,
    });

    return await this.profilRepository.save(profil);
  }

  // =========================================================
  // CREATION GENERIQUE
  // =========================================================
  async create(
    data: Partial<Profil>,
  ): Promise<Profil> {
    const profil =
      this.profilRepository.create(data);

    return await this.profilRepository.save(
      profil,
    );
  }

  // =========================================================
  // TROUVER PAR ID UTILISATEUR
  // =========================================================
  async findByUserId(
    userId: number | string,
  ): Promise<Profil> {
    const profil =
      await this.profilRepository.findOne({
        where: {
          utilisateur: {
            id: Number(userId),
          },
        },
        relations: ['utilisateur'],
      });

    if (!profil) {
      throw new NotFoundException(
        'Profil introuvable',
      );
    }

    return profil;
  }

  // =========================================================
  // METTRE A JOUR PROFIL
  // =========================================================
  async update(
    userId: number | string,
    dto: Partial<Profil>,
  ): Promise<Profil> {
    const profil =
      await this.findByUserId(userId);

    Object.assign(profil, dto);

    return await this.profilRepository.save(
      profil,
    );
  }

  // =========================================================
  // INCREMENTER LIVRES LUS
  // =========================================================
  async incrementLivresLus(
    user: Utilisateur,
  ): Promise<Profil> {
    const profil =
      await this.profilRepository.findOne({
        where: {
          utilisateur: {
            id: user.id,
          },
        },
        relations: ['utilisateur'],
      });

    if (!profil) {
      throw new NotFoundException(
        'Profil introuvable',
      );
    }

    profil.totalLivresLus =
      (profil.totalLivresLus || 0) + 1;

    return await this.profilRepository.save(
      profil,
    );
  }

  // =========================================================
  // SUPPRIMER PROFIL
  // =========================================================
  async remove(
    userId: number | string,
  ): Promise<void> {
    const profil =
      await this.findByUserId(userId);

    await this.profilRepository.remove(profil);
  }
}