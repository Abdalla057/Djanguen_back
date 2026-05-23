/* eslint-disable prettier/prettier */
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Livre } from "../livre/livre.entite";

@Entity()
export class Audio {
  @PrimaryGeneratedColumn()
  id!: number;

  
  @Column()
  fichierUrl!: string;


  @Column()
  fichierAudio!: string;

  @Column()
  pageDebut!: number;

  @Column()
  pageFin!: number;

  @ManyToOne(() => Livre, (livre) => livre.audios ,{ onDelete: 'CASCADE' })
  livre!: Livre;
}
