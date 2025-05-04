/* eslint-disable prettier/prettier */
import {Entity,PrimaryGeneratedColumn,Column,ManyToOne,JoinColumn,} from 'typeorm';
import { Chapitre } from 'src/Chapitre/Chapitre.entite';
  
  @Entity('audios')
  export class Audio {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column()
    url: string;
  
    @Column()
    format: string;
  
    @Column()
    langue: string;
  
    // Relation avec Chapitre
    @ManyToOne(() => Chapitre, (chapitre) => chapitre.audios, {
      onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'idChapitre' })
    chapitre: Chapitre;
  
    @Column()
    idChapitre: number;
  }
  