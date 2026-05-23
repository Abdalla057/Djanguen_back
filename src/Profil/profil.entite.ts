/* eslint-disable prettier/prettier */
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { Utilisateur } from "../utilisateur/utilisateur.entite";
import { Historique } from "../historique/historique.entite";

@Entity("profil")
export class Profil {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  pseudo!: string;

  @Column({ nullable: true })
  avatar!: string;

  @Column({ nullable: true })
  bio!: string;

  @Column({ default: 0 })
  totalLivresLus!: number;

  @OneToOne(() => Utilisateur, (utilisateur) => utilisateur.profil, {
    onDelete: "CASCADE",
  })
  @JoinColumn() // IMPORTANT → côté propriétaire
  utilisateur!: Utilisateur;

  @OneToMany(() => Historique, (historique) => historique.profil)
  historiques!: Historique[];
}
