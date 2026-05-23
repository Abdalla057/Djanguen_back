var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Page } from '../page/page.entite';
import { Audio } from '../audio/audio.entite';
let Livre = class Livre {
    id;
    titre;
    auteur;
    fichierPdf;
    cover;
    description;
    categorie;
    pages;
    audios;
    historique;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Livre.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Livre.prototype, "titre", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Livre.prototype, "auteur", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Livre.prototype, "fichierPdf", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Livre.prototype, "cover", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Livre.prototype, "description", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Livre.prototype, "categorie", void 0);
__decorate([
    OneToMany(() => Page, page => page.livre, { cascade: ['remove'] }),
    __metadata("design:type", Array)
], Livre.prototype, "pages", void 0);
__decorate([
    OneToMany(() => Audio, audio => audio.livre, { cascade: ['remove'] }),
    __metadata("design:type", Array)
], Livre.prototype, "audios", void 0);
Livre = __decorate([
    Entity()
], Livre);
export { Livre };
//# sourceMappingURL=livre.entite.js.map