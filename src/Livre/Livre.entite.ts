/* eslint-disable prettier/prettier */ 
/* eslint-disable prettier/prettier */
// src/livre/entities/livre.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Page } from '../page/page.entite';
import { Audio } from '../audio/audio.entite';

@Entity()
export class Livre {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  titre!: string;

  @Column()
  auteur!: string;

  @Column()
  fichierPdf!: string;

  @Column({ nullable: true })
  cover!: string;
  @Column({ nullable: true })
  description!: string;
  @Column({ nullable: true })
  categorie!: string;

  @OneToMany(() => Page, page => page.livre, { cascade: ['remove'] })
  pages!: Page[];

  @OneToMany(() => Audio, audio => audio.livre, { cascade: ['remove'] })
  audios!: Audio[];
  historique: any;


}

