/* eslint-disable prettier/prettier */
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Page } from '../page/page.entite';
import { Audio } from '../audio/audio.entite';
import {Lecture} from "../lecture/lecture.entite"
import { Historique } from '../historique/historique.entite';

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

  @Column({ nullable: true })
  tag!: string;

  // 🔥 relation correcte
  @OneToMany(() => Page, page => page.livre)
  pages!: Page[];

  @OneToMany(() => Audio, audio => audio.livre)
  audios!: Audio[];
  
  @OneToMany(() => Historique, (historique) => historique.livre)
  historiques!: Historique[];

  @OneToMany(() => Lecture, lecture => lecture.livre)
  lecture!: Lecture[];
  

}