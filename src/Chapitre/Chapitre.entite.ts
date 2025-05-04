/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable prettier/prettier */
import {Entity,PrimaryGeneratedColumn,Column,ManyToOne,OneToMany,JoinColumn,} from 'typeorm';
import { Livre } from 'src/Livre/Livre.entite';
import { Audio } from 'src/Audio/Audio.entite';
  
  @Entity('chapitres')
  export class Chapitre {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column()
    titre: string;
  
    @Column({ type: 'text', nullable: true })
    contenu?: string;
  
    @ManyToOne(() => Livre, () => Livre.Chapitre, {
      onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'idLivre' })
    livre: Livre;
  
    @Column()
    idLivre: number;
  
    @OneToMany(() => Audio, (audio) => audio.chapitre)
    audios: Audio[];
  }
  