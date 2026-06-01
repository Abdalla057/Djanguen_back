/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { Livre } from "../livre/livre.entite";
import { Utilisateur } from "../utilisateur/utilisateur.entite";
import { Audio } from "../audio/audio.entite";
import { Page } from "../page/page.entite";
import { Recherche } from "../recherche/recherche.entite";
import { Lecture } from "../lecture/lecture.entite";

@Injectable()
export class EtatsService {
  constructor(
    @InjectRepository(Livre)
    private livreRepo: Repository<Livre>,

    @InjectRepository(Utilisateur)
    private userRepo: Repository<Utilisateur>,

    @InjectRepository(Audio)
    private audioRepo: Repository<Audio>,

    @InjectRepository(Page)
    private pageRepo: Repository<Page>,
    @InjectRepository(Recherche)
    private rechercheRepo: Repository<Recherche>,
    @InjectRepository(Lecture)
    private lectureRepo: Repository<Lecture>,
  ) {}

  async getStats() {
    const livres = await this.livreRepo.count();
    const users = await this.userRepo.count();
    const audio = await this.audioRepo.count();
    const lecture = await this.lectureRepo.count();
    const recherches = await this.rechercheRepo.count();
    return [
      { label: "Livres", value: livres },
      { label: "Utilisateurs", value: users },
      { label: "Lectures", value: lecture },
      { label: "Audio", value: audio },
    { label: "Recherches", value: recherches },
      
    ];
  }
}
