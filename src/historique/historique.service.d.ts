import { Repository } from "typeorm";
import { Historique } from "./historique.entite";
import { Livre } from "../livre/livre.entite";
import { SaveHistoriqueDto } from "./historique.dto";
export declare class HistoriqueService {
    private readonly historiqueRepository;
    private readonly livreRepository;
    constructor(historiqueRepository: Repository<Historique>, livreRepository: Repository<Livre>);
    saveOrUpdate(dto: SaveHistoriqueDto): Promise<Historique>;
    getHistoriqueByUser(utilisateurId: number): Promise<Historique[]>;
    delete(id: number): Promise<void>;
    getLastBookProgress(utilisateurId: number, livreId: number): Promise<Historique | null>;
}
