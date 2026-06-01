/* eslint-disable prettier/prettier */
import { Controller, Get, Param } from '@nestjs/common';
import { AdminService } from '../admin/admin.service';

import { ApiTags } from '@nestjs/swagger';

@ApiTags('Livres')
@Controller('livres')
export class LivreController {
  constructor(private readonly adminService: AdminService) {}

  // =========================
  // LIST ALL LIVRES
  // =========================
  @Get()
  getAll() {
    return this.adminService.getAllLivres();
  }

  // =========================
  // GET ONE LIVRE
  // =========================
  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.adminService.getLivreById(Number(id));
  }
}