/* eslint-disable prettier/prettier */
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Livre {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  titre: string;

  @Column()
  format: string;

  @Column()
  urlPdf: string;

  @Column()
  status: string;

  @Column()
  langue: string;
    static Chapitre: any;
}
