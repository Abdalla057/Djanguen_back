/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { AdminService } from 'src/admin/admin.service';
import { Chapitre} from 'src/Chapitre/Chapitre.entite';

@Injectable()
export class ChapitreService {
  constructor(private readonly adminService: AdminService) {}

  async ajouterChapitre(data: Partial<Chapitre>) {
    return this.adminService.ajouterChapitre(data);
  }

  async modifierChapitre(id: number, data: Partial<Chapitre>) {
    return this.adminService.modifierChapitre(id, data);
  }

  async supprimerChapitre(id: number) {
    return this.adminService.supprimerChapitre(id);
  }
}




