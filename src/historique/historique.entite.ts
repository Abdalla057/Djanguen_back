/* eslint-disable prettier/prettier */

import { Livre } from "../livre/livre.entite";
import { Profil } from "../Profil/profil.entite";
import { Utilisateur } from "../utilisateur/utilisateur.entite";
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
  Unique,
} from "typeorm";

@Entity("historique")
@Unique(["utilisateurId", "livreId"])
export class Historique {
  @PrimaryGeneratedColumn()
  id!: number;

  /* =========================
     IDS SIMPLES
  ========================= */
  @Column()
  utilisateurId!: number;

  @Column()
  livreId!: number;

  @Column({ nullable: true })
  profilId?: number;

  /* =========================
     PROGRESSION
  ========================= */
  @Column({ default: 1 })
  dernierePage!: number;

  @Column({ default: 1 })
  derniereAudio!: number;

  /* =========================
     TIMESTAMPS
  ========================= */
  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  /* =========================
     RELATION UTILISATEUR
  ========================= */
  @ManyToOne(() => Utilisateur, { onDelete: "CASCADE" })
  @JoinColumn({ name: "utilisateurId" })
  utilisateur!: Utilisateur;

  /* =========================
     RELATION LIVRE
  ========================= */
  @ManyToOne(() => Livre, (livre) => livre.historiques, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "livreId" })
  livre!: Livre;

  /* =========================
     RELATION PROFIL (AVATAR OPTIONNEL)
  ========================= */
  @ManyToOne(() => Profil, (profil) => profil.historiques, {
    nullable: true,
    onDelete: "SET NULL",
  })
  @JoinColumn({ name: "profilId" })
  profil?: Profil;
}