var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Historique } from "./historique.entite";
import { Livre } from "../livre/livre.entite";
let HistoriqueService = class HistoriqueService {
    historiqueRepository;
    livreRepository;
    constructor(historiqueRepository, livreRepository) {
        this.historiqueRepository = historiqueRepository;
        this.livreRepository = livreRepository;
    }
    async saveOrUpdate(dto) {
        const { utilisateurId, livreId, dernierePage, derniereAudio } = dto;
        let entry = await this.historiqueRepository.findOne({
            where: {
                utilisateurId,
                livre: { id: livreId }
            },
            relations: ["livre"],
        });
        if (entry) {
            entry.dernierePage = dernierePage;
            entry.derniereAudio = derniereAudio;
            return this.historiqueRepository.save(entry);
        }
        const livre = await this.livreRepository.findOneBy({ id: livreId });
        if (!livre) {
            throw new NotFoundException(`Livre avec ID ${livreId} non trouvé`);
        }
        entry = this.historiqueRepository.create({
            utilisateurId,
            livre,
            dernierePage,
            derniereAudio,
        });
        return this.historiqueRepository.save(entry);
    }
    async getHistoriqueByUser(utilisateurId) {
        return this.historiqueRepository.find({
            where: { utilisateurId },
            order: { updatedAt: "DESC" },
            relations: ["livre"],
        });
    }
    async delete(id) {
        await this.historiqueRepository.delete(id);
    }
    async getLastBookProgress(utilisateurId, livreId) {
        return this.historiqueRepository.findOne({
            where: { utilisateurId, livre: { id: livreId } },
            order: { updatedAt: "DESC" },
            relations: ["livre"],
        });
    }
};
HistoriqueService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Historique)),
    __param(1, InjectRepository(Livre)),
    __metadata("design:paramtypes", [Repository,
        Repository])
], HistoriqueService);
export { HistoriqueService };
//# sourceMappingURL=historique.service.js.map