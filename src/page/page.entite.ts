/* eslint-disable prettier/prettier */
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Livre } from '../livre/livre.entite';

@Entity()
export class Page {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  numero!: number;

  @Column()
  imagePath!: string;

  @ManyToOne(() => Livre, livre => livre.pages, { onDelete: 'CASCADE' })
  livre!: Livre;
  audio: any;
  image: any;
}
