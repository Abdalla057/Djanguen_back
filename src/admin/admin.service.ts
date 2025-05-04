/* eslint-disable prettier/prettier */
import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Admin } from './admin.entite';
import { CreateAdminDto } from './AdminDTO';

import { Livre } from 'src/Livre/Livre.entite';
import { Chapitre } from 'src/Chapitre/Chapitre.entite';
import { Audio } from 'src/Audio/Audio.entite';


@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Admin)
    private adminRepository: Repository<Admin>,

    @InjectRepository(Livre)
    private livreRepository: Repository<Livre>,

    @InjectRepository(Chapitre)
    private chapitreRepository: Repository<Chapitre>,

    @InjectRepository(Audio)
    private audioRepository: Repository<Audio>,
  ) {}

  // === ADMIN ===

  // admin.service.ts
async create(createAdminDto: CreateAdminDto): Promise<Admin> {
  const { email, password } = createAdminDto;

  // Vérification du mot de passe
  if (!password) {
    throw new Error('Password is required');
  }

  const existingAdmin = await this.findByEmail(email);
  if (existingAdmin) {
    throw new ConflictException('Cet email est déjà utilisé.');
  }

  // Hachage du mot de passe avec bcrypt
  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = this.adminRepository.create({
    email,
    password: hashedPassword,
  });

  return this.adminRepository.save(admin);
}

  async findByEmail(email: string): Promise<Admin | null> {
    return this.adminRepository.findOne({ where: { email } });
  }

  // === LIVRES ===

  async ajouterLivre(data: Partial<Livre>): Promise<Livre> {
    const livre = this.livreRepository.create(data);
    return this.livreRepository.save(livre);
  }

  async modifierLivre(id: number, data: Partial<Livre>): Promise<Livre> {
    const livre = await this.livreRepository.findOne({ where: { id } });
    if (!livre) throw new NotFoundException('Livre non trouvé');

    Object.assign(livre, data);
    return this.livreRepository.save(livre);
  }

  async supprimerLivre(id: number): Promise<void> {
    const result = await this.livreRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Livre non trouvé');
    }
  }

  async getAllLivres(): Promise<Livre[]> {
    return this.livreRepository.find();
  }

  async getLivreById(id: number): Promise<Livre> {
    const livre = await this.livreRepository.findOne({ where: { id } });
    if (!livre) throw new NotFoundException('Livre non trouvé');
    return livre;
  }

  // === CHAPITRES ===

  async ajouterChapitre(data: Partial<Chapitre>): Promise<Chapitre> {
    const chapitre = this.chapitreRepository.create(data);
    return this.chapitreRepository.save(chapitre);
  }

  async modifierChapitre(id: number, data: Partial<Chapitre>): Promise<Chapitre> {
    const chapitre = await this.chapitreRepository.findOne({ where: { id } });
    if (!chapitre) throw new NotFoundException('Chapitre non trouvé');

    Object.assign(chapitre, data);
    return this.chapitreRepository.save(chapitre);
  }

  async supprimerChapitre(id: number): Promise<{ message: string }> {
    const result = await this.chapitreRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException('Chapitre non trouvé');
    return { message: 'Chapitre supprimé avec succès' };
  }

  // === AUDIOS ===

  async ajouterAudio(data: Partial<Audio>): Promise<Audio> {
    const audio = this.audioRepository.create(data);
    return this.audioRepository.save(audio);
  }

  async modifierAudio(id: number, data: Partial<Audio>): Promise<Audio> {
    const audio = await this.audioRepository.findOne({ where: { id } });
    if (!audio) throw new NotFoundException('Audio non trouvé');

    Object.assign(audio, data);
    return this.audioRepository.save(audio);
  }

  async supprimerAudio(id: number): Promise<{ message: string }> {
    const result = await this.audioRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException('Audio non trouvé');
    return { message: 'Audio supprimé avec succès' };
  }
}
