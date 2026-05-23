import { Repository } from 'typeorm';
import { Profil } from './profil.entite';
import { Utilisateur } from '../utilisateur/utilisateur.entite';
export declare class ProfilService {
    private readonly profilRepository;
    constructor(profilRepository: Repository<Profil>);
    createForUser(userId: number | string): Promise<Profil>;
    create(data: Partial<Profil>): Promise<Profil>;
    findByUserId(userId: number | string): Promise<Profil>;
    update(userId: number | string, dto: Partial<Profil>): Promise<Profil>;
    incrementLivresLus(user: Utilisateur): Promise<Profil>;
}
