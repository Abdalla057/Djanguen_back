/* eslint-disable prettier/prettier */

import { Entity, PrimaryGeneratedColumn, Column, OneToOne, OneToMany, JoinColumn } from "typeorm";
import { Recherche } from "../recherche/recherche.entite";
import {Lecture } from "../lecture/lecture.entite"
import { Profil } from "../Profil/profil.entite";

@Entity("utilisateur")

export class Utilisateur {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    nomUtilisateur!: string;

    @Column({ nullable: true })
    prenomUtilisateur?: string;

    @Column({
        unique: true,
        nullable: true,
    })
    pseudo!: string;

    @Column({ unique: true })
    email!: string;

    @Column()
    motDePasse!: string;

    // ======================================================
    // RELATION PROFIL
    // ======================================================

    @OneToOne(() => Profil, (profil) => profil.utilisateur, {
        cascade: true,
    })

    @JoinColumn()

    profil!: Profil;

    // ======================================================
    // ROLE UTILISATEUR
    // ======================================================

    @Column({
        type: "enum",
        enum: ["USER", "ADMIN"],
        default: "USER",
    })

    role!: "USER" | "ADMIN";

    // ======================================================
    // STATUT UTILISATEUR
    // ======================================================

    @Column({
        default: "ACTIF",
    })

    statut!: "ACTIF" | "INACTIF";

    @OneToMany(() => Lecture, (lectures) => lectures.utilisateur)
    lectures!: Lecture[];

    @OneToMany(() => Recherche, (recherche) => recherche.utilisateur)
    recherches!: Recherche[];

}