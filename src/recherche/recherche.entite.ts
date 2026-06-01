/* eslint-disable prettier/prettier */
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from "typeorm";

import { Utilisateur } from "../utilisateur/utilisateur.entite";


@Entity()
export class Recherche {

  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Utilisateur, (utilisateur) => utilisateur.recherches, {
    onDelete: "CASCADE",
  })
  utilisateur!: Utilisateur;

  @Column()
  query!: string;

  @CreateDateColumn()
  createdAt!: Date;
}