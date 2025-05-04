/* eslint-disable prettier/prettier */
// src/auth/auth.module.ts
// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AdminModule } from 'src/admin/admin.module'; // ✅ Assure-toi que AdminModule est importé ici
import { JwtStrategy } from './JWT';

@Module({
  imports: [
    AdminModule, // Assure-toi que AdminModule est bien dans les imports
    JwtModule.register({
      secret: 'maCleSecreteJWT', // Utilisation de la clé codée en dur
      signOptions: { expiresIn: '1d' }, // Le token expire après 1 jour
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
})
export class AuthModule {}
