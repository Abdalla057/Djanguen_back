import { HistoriqueService } from "./historique.service";
import { SaveHistoriqueDto } from "./historique.dto";
export declare class HistoriqueController {
    private readonly service;
    constructor(service: HistoriqueService);
    track(dto: SaveHistoriqueDto): Promise<import("./historique.entite").Historique>;
    getByUser(userId: number): Promise<import("./historique.entite").Historique[]>;
    getLastProgress(userId: string, livreId: string): Promise<import("./historique.entite").Historique | null>;
    delete(id: string): Promise<void>;
}
