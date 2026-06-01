/* eslint-disable prettier/prettier */
import { Controller, Get } from "@nestjs/common";
import { RechercheService } from "./recherche.service";

@Controller("recherche")
export class RechercheController {

 constructor(
  private readonly rechercheService: RechercheService
) {}
  @Get("stats")
  getStats() {
    return this.rechercheService.getStats();
  }
}