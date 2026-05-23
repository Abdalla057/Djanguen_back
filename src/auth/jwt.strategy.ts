/* eslint-disable prettier/prettier */

import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

/* =========================================================
   PAYLOAD JWT
========================================================= */
export interface JwtPayload {
  sub: number;
  email: string;
  role: string;
  pseudo: string;
}

/* =========================================================
   JWT STRATEGY
========================================================= */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      //  Récupère le token depuis: Authorization: Bearer <token>
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),

      //  refuse les tokens expirés
      ignoreExpiration: false,

      //  secret JWT (doit être IDENTIQUE au sign())
      secretOrKey:
        process.env.JWT_SECRET || 'SECRET_KEY_123',
    });
  }

  /**
   * Cette méthode est appelée AUTOMATIQUEMENT
   * après validation du token JWT
   */
  validate(payload: JwtPayload) {
    console.log('✅ JWT PAYLOAD DÉCODÉ :', payload);

    return {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
      pseudo: payload.pseudo,
    };
  }
}