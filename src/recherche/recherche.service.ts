/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Recherche } from "./recherche.entite";

@Injectable()
export class RechercheService {

  constructor(
    @InjectRepository(Recherche)
    private readonly rechercheRepo: Repository<Recherche>,
  ) {}

  /* ================================================================
     COUNT RECHERCHES
  ================================================================ */

  async countRecherches(): Promise<number> {
    return await this.rechercheRepo.count();
  }

  /* ================================================================
     STATS
  ================================================================ */

  async getStats() {
    const total = await this.countRecherches();

    return {
      total,
    };
  }
}