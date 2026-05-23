/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-return */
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
@Unique(["utilisateurId", "livreId"]) // 🔒 empêche doublon
export class Historique {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  utilisateurId!: number;

  @Column()
  livreId!: number;

  @Column({ default: 1 })
  dernierePage!: number;

  @Column({ default: 1 })
  derniereAudio!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => Utilisateur, { onDelete: "CASCADE" })
  @JoinColumn({ name: "utilisateurId" })
  utilisateur!: Utilisateur;

  @ManyToOne(() => Livre, (livre) => livre.historique, { onDelete: "CASCADE" })
  @JoinColumn({ name: "livreId" })
  livre!: Livre;

  @ManyToOne(() => Profil, (profil) => profil.historiques, {
    onDelete: "CASCADE",
    nullable: true,
  })
  profil?: Profil;
  nomProfil?: string;
  prenomProfil?: string;
}
