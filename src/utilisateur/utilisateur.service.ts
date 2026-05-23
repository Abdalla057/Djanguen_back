/* eslint-disable prettier/prettier */
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import * as bcrypt from 'bcrypt';

import { Utilisateur } from './utilisateur.entite';

@Injectable()
export class UtilisateurService {
  constructor(
    @InjectRepository(Utilisateur)
    private readonly utilisateurRepository: Repository<Utilisateur>,
  ) {}

  // =============================
  // RÉCUPÉRER TOUS LES UTILISATEURS
  // =============================
  async findAll(): Promise<Utilisateur[]> {
    return this.utilisateurRepository.find();
  }

  // =============================
  // CRÉER UTILISATEUR
  // =============================
  async create(data: Partial<Utilisateur>) {
    const user = this.utilisateurRepository.create(data);

    return await this.utilisateurRepository.save(user);
  }

  // =============================
  // CRÉATION ADMIN UNIQUE
  // =============================
  async createDefaultAdmin() {
    const adminExists =
      await this.utilisateurRepository.findOne({
        where: { role: 'ADMIN' },
      });

    // Si admin existe déjà
    if (adminExists) {
      console.log('Admin déjà existant');
      return;
    }

    // Hash password admin
    const hashedPassword = await bcrypt.hash(
      'admin057',
      10,
    );

    // Création admin
    const admin = this.utilisateurRepository.create({
      nomUtilisateur: 'Admin',
      prenomUtilisateur: 'Principal',
      pseudo: 'admin',
      email: 'admin057@gmail.com',
      motDePasse: hashedPassword,
      role: 'ADMIN',
    });

    await this.utilisateurRepository.save(admin);

    console.log('Admin créé avec succès');
  }

  // =============================
  // RECHERCHE PAR PSEUDO
  // =============================
  async findByPseudo(pseudo: string) {
    return await this.utilisateurRepository.findOne({
      where: { pseudo },
    });
  }

  // =============================
  // RECHERCHE PAR EMAIL
  // =============================
  async findByEmail(email: string) {
    return await this.utilisateurRepository.findOne({
      where: { email },
    });
  }

  // =============================
  // RECHERCHE PAR ID
  // =============================
  async findByID(id: number) {
    return await this.utilisateurRepository.findOne({
      where: { id },
    });
  }

  // =============================
  // MISE À JOUR
  // =============================
  async update(
    id: number,
    data: Partial<Utilisateur>,
  ) {
    const user = await this.findByID(id);

    if (!user) {
      throw new NotFoundException(
        'Utilisateur introuvable',
      );
    }

    Object.assign(user, data);

    return await this.utilisateurRepository.save(user);
  }

  // =============================
  // SUPPRESSION
  // =============================
  async remove(id: number) {
    const user = await this.findByID(id);

    if (!user) {
      throw new NotFoundException(
        'Utilisateur introuvable',
      );
    }

    return await this.utilisateurRepository.remove(user);
  }
}