/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
  forwardRef,
  Inject,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

import { UtilisateurService } from '../utilisateur/utilisateur.service';
import { ProfilService } from '../Profil/profil.service';

import { GoogleUser } from './types/google.type';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,

    @Inject(forwardRef(() => UtilisateurService))
    private readonly utilisateurService: UtilisateurService,

    @Inject(forwardRef(() => ProfilService))
    private readonly profilService: ProfilService,
  ) {}

  /* =========================================================
     INSCRIPTION
  ========================================================= */
  async register(dto: RegisterDto) {
    const existingUser = await this.utilisateurService.findByEmail(dto.email);

    if (existingUser) {
      throw new BadRequestException('Email déjà utilisé');
    }

    const pseudo = dto.pseudo?.trim();

    if (!pseudo) {
      throw new BadRequestException('Le pseudo est obligatoire');
    }

    const existingPseudo = await this.utilisateurService.findByPseudo(pseudo);

    if (existingPseudo) {
      throw new BadRequestException('Pseudo déjà utilisé');
    }

    const hashedPassword = await bcrypt.hash(dto.motDePasse, 10);

    const utilisateur = await this.utilisateurService.create({
      nomUtilisateur: dto.nomUtilisateur,
      prenomUtilisateur: dto.prenomUtilisateur,
      pseudo,
      email: dto.email,
      motDePasse: hashedPassword,
      role: 'USER',
    });

    console.log('✅ Utilisateur créé id:', utilisateur.id);

    try {
      const profil = await this.profilService.createForUser(
        utilisateur.id.toString(),
        pseudo,
      );
      console.log('✅ Profil créé id:', profil.id);
    } catch (err) {
      console.error('❌ Erreur création profil:', err);
    }

    const token = this.signAccessToken(utilisateur);

    return {
      token,
      utilisateur: this.sanitizeUser(utilisateur),
    };
  }

  /* =========================================================
     LOGIN CLASSIQUE
  ========================================================= */
  async login(dto: LoginDto) {
    const utilisateur = await this.utilisateurService.findByEmail(dto.email);

    if (!utilisateur) {
      throw new UnauthorizedException('Email ou mot de passe invalide');
    }

    const passwordValid = await bcrypt.compare(
      dto.motDePasse,
      utilisateur.motDePasse,
    );

    if (!passwordValid) {
      throw new UnauthorizedException('Email ou mot de passe invalide');
    }

    const token = this.signAccessToken(utilisateur);

    return {
      token,
      utilisateur: this.sanitizeUser(utilisateur),
    };
  }

  /* =========================================================
     LOGIN GOOGLE
  ========================================================= */
  async loginWithGoogle(googleUser: GoogleUser) {
    let utilisateur = await this.utilisateurService.findByEmail(googleUser.email);

    if (!utilisateur) {
      const pseudo =
        googleUser.email?.split('@')[0] || `user_${Date.now()}`;

      utilisateur = await this.utilisateurService.create({
        email: googleUser.email,
        nomUtilisateur: googleUser.nom ?? 'GoogleUser',
        prenomUtilisateur: googleUser.prenom ?? '',
        pseudo,
        role: 'USER',
      });

      console.log('✅ Utilisateur Google créé id:', utilisateur.id);

      try {
        const profil = await this.profilService.createForUser(
          utilisateur.id.toString(),
          pseudo,
        );
        console.log('✅ Profil Google créé id:', profil.id);
      } catch (err) {
        console.error('❌ Erreur création profil Google:', err);
      }
    }

    const token = this.signAccessToken(utilisateur);

    return {
      token,
      utilisateur: this.sanitizeUser(utilisateur),
    };
  }

  /* =========================================================
     SIGN JWT
  ========================================================= */
  signAccessToken(utilisateur: any) {
    return this.jwtService.sign(
      {
        sub: utilisateur.id,
        email: utilisateur.email,
        role: utilisateur.role,
        pseudo: utilisateur.pseudo,
      },
      {
        secret: process.env.JWT_SECRET || 'SECRET_KEY_123',
        expiresIn: '1d',
      },
    );
  }

  /* =========================================================
     REMOVE PASSWORD
  ========================================================= */
  private sanitizeUser(utilisateur: any) {
    const { motDePasse, ...safeUser } = utilisateur;
    return safeUser;
  }
}