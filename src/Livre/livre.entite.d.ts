import { Page } from '../page/page.entite';
import { Audio } from '../audio/audio.entite';
export declare class Livre {
    id: number;
    titre: string;
    auteur: string;
    fichierPdf: string;
    cover: string;
    description: string;
    categorie: string;
    pages: Page[];
    audios: Audio[];
    historique: any;
}
