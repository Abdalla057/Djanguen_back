import { Module, forwardRef } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";

import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtStrategy } from "./jwt.strategy";
import { GoogleStrategy } from "./strategies/strategy";

import { UtilisateurModule } from "../utilisateur/utilisateur.module";
import { ProfilModule } from "../Profil/profil.module";

@Module({
  imports: [
    PassportModule, // 🔥 OBLIGATOIRE

    forwardRef(() => UtilisateurModule),
    forwardRef(() => ProfilModule),

    JwtModule.register({
      secret: process.env.JWT_SECRET || "SECRET_KEY_123",
      signOptions: { expiresIn: "1d" },
    }),
  ],

  controllers: [AuthController],

  providers: [AuthService, JwtStrategy, GoogleStrategy],

  exports: [AuthService, JwtModule],
})
export class AuthModule {}
