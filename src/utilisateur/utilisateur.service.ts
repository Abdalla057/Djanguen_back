/* eslint-disable prettier/prettier */
import {
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import * as bcrypt from "bcrypt";

import { Utilisateur } from "./utilisateur.entite";

@Injectable()
export class UtilisateurService {

  constructor(
    @InjectRepository(Utilisateur)
    private readonly utilisateurRepository: Repository<Utilisateur>,
  ) {}

  // ================================================================
  // RÉCUPÉRER TOUS LES UTILISATEURS
  // ================================================================

  async findAll(): Promise<Utilisateur[]> {
    const users: Utilisateur[] =
      await this.utilisateurRepository.find();

    return users;
  }

  // ================================================================
  // CRÉER UTILISATEUR
  // ================================================================

  async create(
    data: Partial<Utilisateur>,
  ): Promise<Utilisateur> {

    const user = this.utilisateurRepository.create(data);

    const savedUser: Utilisateur =
      await this.utilisateurRepository.save(user);

    return savedUser;
  }

  // ================================================================
  // CRÉATION ADMIN UNIQUE
  // ================================================================

  async createDefaultAdmin(): Promise<void> {

    const adminExists =
      await this.utilisateurRepository.findOne({
        where: { role: "ADMIN" },
      });

    if (adminExists) {
      console.log("Admin déjà existant");
      return;
    }

    const hashedPassword = await bcrypt.hash(
      "admin057",
      10,
    );

    const admin = this.utilisateurRepository.create({
      nomUtilisateur: "Admin",
      prenomUtilisateur: "Principal",
      pseudo: "admin",
      email: "admin057@gmail.com",
      motDePasse: hashedPassword,
      role: "ADMIN",
    });

    await this.utilisateurRepository.save(admin);

    console.log("Admin créé avec succès");
  }

  // ================================================================
  // RECHERCHE PAR PSEUDO
  // ================================================================

  async findByPseudo(
    pseudo: string,
  ): Promise<Utilisateur | null> {

    return await this.utilisateurRepository.findOne({
      where: { pseudo },
    });
  }

  // ================================================================
  // RECHERCHE PAR EMAIL
  // ================================================================

  async findByEmail(
    email: string,
  ): Promise<Utilisateur | null> {

    return await this.utilisateurRepository.findOne({
      where: { email },
    });
  }

  // ================================================================
  // RECHERCHE PAR ID
  // ================================================================

  async findByID(
    id: number,
  ): Promise<Utilisateur | null> {

    return await this.utilisateurRepository.findOne({
      where: { id },
    });
  }

  // ================================================================
  // MISE À JOUR
  // ================================================================

  async update(
    id: number,
    data: Partial<Utilisateur>,
  ): Promise<Utilisateur> {

    const user = await this.findByID(id);

    if (!user) {
      throw new NotFoundException(
        "Utilisateur introuvable",
      );
    }

    Object.assign(user, data);

    const updatedUser: Utilisateur =
      await this.utilisateurRepository.save(user);

    return updatedUser;
  }

  // ================================================================
  // SUPPRESSION
  // ================================================================

  async remove(id: number): Promise<Utilisateur> {

    const user = await this.findByID(id);

    if (!user) {
      throw new NotFoundException(
        "Utilisateur introuvable",
      );
    }

    return await this.utilisateurRepository.remove(user);
  }
}