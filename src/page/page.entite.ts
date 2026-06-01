/* eslint-disable prettier/prettier */
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Livre } from '../livre/livre.entite';

@Entity()
export class Page {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  numero!: number;

  @Column()
  imagePath!: string;

  //  IMPORTANT : FK explicite (sinon TypeORM bug silencieux)
  @Column()
  livreId!: number;

  @ManyToOne(() => Livre, livre => livre.pages, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'livreId' }) // 🔥 clé de liaison réelle
  livre!: Livre;
}