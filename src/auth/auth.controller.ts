/* eslint-disable prettier/prettier */
import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UseGuards,
  UnauthorizedException,
} from '@nestjs/common';

import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

import { AuthGuard } from '@nestjs/passport';
import type { Request, Response } from 'express';

import { GoogleUser } from './types/google.type';



import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // =============================
  // INSCRIPTION
  // =============================
  @Post('inscription')
  @ApiOperation({ summary: 'Inscription utilisateur' })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({ status: 201, description: 'Utilisateur créé avec succès' })
  register(@Body() dto: RegisterDto) {
  return this.authService.register(dto);
  }

  // =============================
  // LOGIN CLASSIQUE
  // =============================
  @Post('connexion')
  @ApiOperation({ summary: 'Connexion utilisateur' })
  @ApiBody({ type: LoginDto })
  @ApiResponse({ status: 200, description: 'Connexion réussie' })
  @ApiResponse({ status: 401, description: 'Identifiants invalides' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  // =============================
  // GOOGLE LOGIN REDIRECT
  // =============================
  @Get('google/login')
  @ApiOperation({ summary: 'Redirection vers Google OAuth' })
  @UseGuards(AuthGuard('google'))
  googleLogin() {}

  // =============================
  // GOOGLE REDIRECT
  // =============================
  @Get('google/redirect')
  @ApiOperation({ summary: 'Callback Google OAuth (retour JSON)' })
  @UseGuards(AuthGuard('google'))
  async googleRedirect(@Req() req: Request & { user: GoogleUser }) {
    return this.authService.loginWithGoogle(req.user);
  }

  // =============================
  // GOOGLE CALLBACK COOKIE
  // =============================
  @Get('google/callback')
  @ApiOperation({ summary: 'Callback Google OAuth (cookie + redirection)' })
  @UseGuards(AuthGuard('google'))
  async googleCallback(
    @Req() req: Request & { user?: GoogleUser },
    @Res() res: Response,
  ) {
    if (!req.user) {
      throw new UnauthorizedException('Utilisateur Google non trouvé');
    }

    const { token } = await this.authService.loginWithGoogle(req.user);

    res.cookie('access_token', token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 1000,
    });

    const frontendUrl =
      process.env.FRONTEND_URL || 'http://localhost:5173/site';

    return res.redirect(`${frontendUrl}?token=${token}`);
  }

}