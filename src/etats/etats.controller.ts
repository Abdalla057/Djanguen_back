/* eslint-disable prettier/prettier */
import { Controller, Get } from "@nestjs/common";
import { EtatsService } from "./etats.service";

@Controller("admin/etats")
export class EtatsController {

  constructor(private readonly etatsService: EtatsService) {}

  @Get("stats")
  getStats() {
    return this.etatsService.getStats();
  }
}