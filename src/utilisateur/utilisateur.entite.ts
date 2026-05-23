/* eslint-disable prettier/prettier */
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from "typeorm";
import { Profil } from "../Profil/profil.entite";

@Entity("utilisateur")
export class Utilisateur {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nomUtilisateur!: string;

  @Column({ nullable: true })
  prenomUtilisateur?: string;

  @Column({
    unique: true,
    nullable: true,

  })
  pseudo!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  motDePasse!: string;

  // Relation OneToOne avec Profil
  @OneToOne(() => Profil, (profil) => profil.utilisateur, {
    cascade: true, // permet de créer ou mettre à jour le profil automatiquement
  })
  @JoinColumn() // nécessaire pour OneToOne propriétaire de la relation
  profil!: Profil;

  @Column({
    type: "enum",
    enum: ["USER", "ADMIN"],
    default: "USER",
  })
  role!: "USER" | "ADMIN";

  Et_en_ligne!: boolean

}
