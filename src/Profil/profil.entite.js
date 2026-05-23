var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany, } from "typeorm";
import { Utilisateur } from "../utilisateur/utilisateur.entite";
import { Historique } from "../historique/historique.entite";
let Profil = class Profil {
    id;
    pseudo;
    avatar;
    bio;
    totalLivresLus;
    utilisateur;
    historiques;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Profil.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Profil.prototype, "pseudo", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Profil.prototype, "avatar", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Profil.prototype, "bio", void 0);
__decorate([
    Column({ default: 0 }),
    __metadata("design:type", Number)
], Profil.prototype, "totalLivresLus", void 0);
__decorate([
    OneToOne(() => Utilisateur, (utilisateur) => utilisateur.profil, {
        onDelete: "CASCADE",
    }),
    JoinColumn(),
    __metadata("design:type", Utilisateur)
], Profil.prototype, "utilisateur", void 0);
__decorate([
    OneToMany(() => Historique, (historique) => historique.profil),
    __metadata("design:type", Array)
], Profil.prototype, "historiques", void 0);
Profil = __decorate([
    Entity("profil")
], Profil);
export { Profil };
//# sourceMappingURL=profil.entite.js.map