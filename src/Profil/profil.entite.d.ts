import { Utilisateur } from "../utilisateur/utilisateur.entite";
import { Historique } from "../historique/historique.entite";
export declare class Profil {
    id: number;
    pseudo: string;
    avatar: string;
    bio: string;
    totalLivresLus: number;
    utilisateur: Utilisateur;
    historiques: Historique[];
}
