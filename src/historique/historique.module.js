var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Historique } from "./historique.entite";
import { HistoriqueService } from "./historique.service";
import { HistoriqueController } from "./historique.controller";
import { Livre } from "../livre/livre.entite";
import { Utilisateur } from "../utilisateur/utilisateur.entite";
let HistoriqueModule = class HistoriqueModule {
};
HistoriqueModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([Historique, Livre, Utilisateur])],
        providers: [HistoriqueService],
        controllers: [HistoriqueController],
    })
], HistoriqueModule);
export { HistoriqueModule };
//# sourceMappingURL=historique.module.js.map