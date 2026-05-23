/* eslint-disable prettier/prettier */
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { JwtPayload } from '../auth/types/jwt-payload.interface';

interface AuthRequest extends Request {
  user?: JwtPayload;
}

/**
 * Décorateur pour récupérer l'utilisateur courant depuis le JWT
 *
 * Usage :
 *  - @GetUser() → retourne tout l'utilisateur
 *  - @GetUser('userId') → retourne une propriété spécifique
 */
export const GetUser = createParamDecorator(
  (data: keyof JwtPayload | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<AuthRequest>();

    const user = request.user;

    // sécurité : évite crash si user undefined
    if (!user) return null;

    return data ? user[data] : user;
  },
);

export default GetUser;