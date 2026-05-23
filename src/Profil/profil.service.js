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
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profil } from './profil.entite';
let ProfilService = class ProfilService {
    profilRepository;
    constructor(profilRepository) {
        this.profilRepository = profilRepository;
    }
    async createForUser(userId) {
        const profil = this.profilRepository.create({
            utilisateur: { id: Number(userId) },
            totalLivresLus: 0,
        });
        return this.profilRepository.save(profil);
    }
    async create(data) {
        const profil = this.profilRepository.create(data);
        return this.profilRepository.save(profil);
    }
    async findByUserId(userId) {
        const profil = await this.profilRepository.findOne({
            where: { utilisateur: { id: Number(userId) } },
            relations: ['utilisateur'],
        });
        if (!profil) {
            throw new NotFoundException('Profil introuvable');
        }
        return profil;
    }
    async update(userId, dto) {
        const profil = await this.findByUserId(userId);
        Object.assign(profil, dto);
        return this.profilRepository.save(profil);
    }
    async incrementLivresLus(user) {
        const profil = await this.profilRepository.findOne({
            where: { utilisateur: { id: user.id } },
            relations: ['utilisateur'],
        });
        if (!profil) {
            throw new NotFoundException('Profil introuvable');
        }
        profil.totalLivresLus = (profil.totalLivresLus || 0) + 1;
        return this.profilRepository.save(profil);
    }
};
ProfilService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Profil)),
    __metadata("design:paramtypes", [Repository])
], ProfilService);
export { ProfilService };
//# sourceMappingURL=profil.service.js.map