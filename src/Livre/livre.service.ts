/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { AdminService } from 'src/admin/admin.service';
import { Livre } from './Livre.entite';

@Injectable()
export class LivreService {
  constructor(private readonly adminService: AdminService) {}

  // Appel des méthodes de AdminService pour gérer les livres

  async ajouterLivre(data: Partial<Livre>): Promise<Livre> {
    return this.adminService.ajouterLivre(data);
  }

  async modifierLivre(id: number, data: Partial<Livre>): Promise<Livre> {
    return this.adminService.modifierLivre(id, data);
  }

  async supprimerLivre(id: number): Promise<void> {
    return this.adminService.supprimerLivre(id);
  }

  async getAllLivres(): Promise<Livre[]> {
    return this.adminService.getAllLivres();
  }

  async getLivreById(id: number): Promise<Livre> {
    return this.adminService.getLivreById(id);
  }
}
