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
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET is not defined');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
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