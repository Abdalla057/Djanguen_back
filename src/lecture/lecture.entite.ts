/* eslint-disable prettier/prettier */

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from "typeorm";

import { Utilisateur } from "../utilisateur/utilisateur.entite";
import { Livre } from "../livre/livre.entite";

@Entity()
export class Lecture {

  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Utilisateur, (utilisateur) => utilisateur.lectures, {
    onDelete: "CASCADE",
  })
  utilisateur!: Utilisateur ;

  @ManyToOne(() => Livre, (livre) => livre.lecture, {
    onDelete: "CASCADE",
  })
  livre!: Livre;

  @Column({ default: 1 })
  pageActuelle!: number;

  @Column({ default: 0 })
  progression!: number; // %

  @CreateDateColumn()
  createdAt!: Date;
}