/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { AdminService } from 'src/admin/admin.service';
import { Audio } from 'src/Audio/Audio.entite';

@Injectable()
export class AudioService {
  constructor(private readonly adminService: AdminService) {}

  async ajouterAudio(data: Partial<Audio>) {
    return this.adminService.ajouterAudio(data);
  }

  async modifierAudio(id: number, data: Partial<Audio>) {
    return this.adminService.modifierAudio(id, data);
  }

  async supprimerAudio(id: number) {
    return this.adminService.supprimerAudio(id);
  }
}
