import { AdminService } from 'src/admin/admin.service';
import { Livre } from './livre.entite';
export declare class LivreController {
    private readonly adminService;
    constructor(adminService: AdminService);
    getAllLivres(): Promise<Livre[]>;
}
