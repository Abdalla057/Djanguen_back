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
import { Controller, Post, Body, Get, Param, Delete } from "@nestjs/common";
import { HistoriqueService } from "./historique.service";
import { SaveHistoriqueDto } from "./historique.dto";
import { ParseIntPipe } from "@nestjs/common";
let HistoriqueController = class HistoriqueController {
    service;
    constructor(service) {
        this.service = service;
    }
    async track(dto) {
        return await this.service.saveOrUpdate(dto);
    }
    async getByUser(userId) {
        return await this.service.getHistoriqueByUser(userId);
    }
    async getLastProgress(userId, livreId) {
        return await this.service.getLastBookProgress(+userId, +livreId);
    }
    delete(id) {
        return this.service.delete(+id);
    }
};
__decorate([
    Post("historique"),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SaveHistoriqueDto]),
    __metadata("design:returntype", Promise)
], HistoriqueController.prototype, "track", null);
__decorate([
    Get("historique/:userId"),
    __param(0, Param("userId", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], HistoriqueController.prototype, "getByUser", null);
__decorate([
    Get("historique/:userId/:livreId"),
    __param(0, Param("userId")),
    __param(1, Param("livreId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], HistoriqueController.prototype, "getLastProgress", null);
__decorate([
    Delete("historique/:id"),
    __param(0, Param("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], HistoriqueController.prototype, "delete", null);
HistoriqueController = __decorate([
    Controller("lecture"),
    __metadata("design:paramtypes", [HistoriqueService])
], HistoriqueController);
export { HistoriqueController };
//# sourceMappingURL=historique.controller.js.map