/* eslint-disable prettier/prettier */
import {
  Injectable,
  NotFoundException,
  Inject,
  forwardRef,
} from "@nestjs/common";

import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import * as bcrypt from "bcrypt";

import { Utilisateur } from "./utilisateur.entite";
import { ProfilService } from "../Profil/profil.service";


@Injectable()
export class UtilisateurService {

  constructor(
    @InjectRepository(Utilisateur)
    private readonly utilisateurRepository: Repository<Utilisateur>,

    @Inject(forwardRef(() => ProfilService))
    private readonly profilService: ProfilService,
  ) {}

  // ================================================================
  // RÉCUPÉRER TOUS LES UTILISATEURS
  // ================================================================

  async findAll(): Promise<Utilisateur[]> {
    return await this.utilisateurRepository.find();
  }

  // ================================================================
  // CRÉER UTILISATEUR
  // ================================================================

  async create(data: Partial<Utilisateur>): Promise<Utilisateur> {
    const user = this.utilisateurRepository.create(data);
    return await this.utilisateurRepository.save(user);
  }

  // ================================================================
  // CRÉATION ADMIN UNIQUE
  // ================================================================

  async createDefaultAdmin(): Promise<void> {
    const adminExists = await this.utilisateurRepository.findOne({
      where: { role: "ADMIN" },
    });

    if (adminExists) {
      console.log("Admin déjà existant");
      return;
    }

    const hashedPassword = await bcrypt.hash("admin057", 10);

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

  async findByPseudo(pseudo: string): Promise<Utilisateur | null> {
    return await this.utilisateurRepository.findOne({ where: { pseudo } });
  }

  // ================================================================
  // RECHERCHE PAR EMAIL
  // ================================================================

  async findByEmail(email: string): Promise<Utilisateur | null> {
    return await this.utilisateurRepository.findOne({ where: { email } });
  }

  // ================================================================
  // RECHERCHE PAR ID — charge le profil (avatar inclus)
  // ================================================================

  async findByID(id: number): Promise<Utilisateur | null> {
    return await this.utilisateurRepository.findOne({
      where: { id },
      relations: ["profil"], // ← profil.avatar disponible
    });
  }

  // ================================================================
  // MISE À JOUR
  // ================================================================

  async update(id: number, data: Partial<Utilisateur>): Promise<Utilisateur> {
    const user = await this.findByID(id);

    if (!user) throw new NotFoundException("Utilisateur introuvable");

    Object.assign(user, data);
    return await this.utilisateurRepository.save(user);
  }

  // ================================================================
  // SUPPRESSION
  // ================================================================

  async remove(id: number): Promise<Utilisateur> {
    const user = await this.findByID(id);

    if (!user) throw new NotFoundException("Utilisateur introuvable");

    return await this.utilisateurRepository.remove(user);
  }

  // ================================================================
  // MISE À JOUR AVATAR — crée le profil si absent
  // ================================================================

  async updateAvatar(id: number, filename: string): Promise<Utilisateur> {
    let user = await this.utilisateurRepository.findOne({
      where: { id },
      relations: ["profil"],
    });

    if (!user) throw new NotFoundException("Utilisateur introuvable");

    // Si l'utilisateur n'a pas encore de profil, on en crée un à la volée
    if (!user.profil) {
      await this.profilService.createForUser(
        user.id.toString(),
        user.pseudo,
      );
      // Recharge avec le profil nouvellement créé
      user = await this.utilisateurRepository.findOne({
        where: { id },
        relations: ["profil"],
      });
      if (!user?.profil) throw new NotFoundException("Impossible de créer le profil");
    }

    user.profil.avatar = filename;
    return await this.utilisateurRepository.save(user);
  }
}