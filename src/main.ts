/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */

import { NestFactory } from '@nestjs/core';

import {
  NestExpressApplication,
} from '@nestjs/platform-express';

import { AppModule } from './app.module';

import { join } from 'path';

/* ================= SWAGGER ================= */
import { SwaggerModule,DocumentBuilder} from '@nestjs/swagger';

const PORT = 3000;

/* =========================================================
   CORS
========================================================= */
const CORS_OPTIONS = {
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
  ],
  credentials: true,
};

async function bootstrap() {

  /* =========================================================
     CREATE APP
  ========================================================= */
  const app =
    await NestFactory.create<NestExpressApplication>(
      AppModule,
    );

  /* =========================================================
     1. ENABLE CORS
  ========================================================= */
  app.enableCors(CORS_OPTIONS);

  /* =========================================================
     2. STATIC FILES
     uploads/images
     uploads/pdf
     uploads/audio
  ========================================================= */
  app.useStaticAssets(
    join(process.cwd(), 'uploads'),
    {
      prefix: '/uploads/',
    },
  );

  /* =========================================================
     3. CONTENT SECURITY POLICY
  ========================================================= */
  app.use((req, res, next) => {

    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "img-src 'self' data: blob: http://localhost:3000",
        "media-src 'self' blob: http://localhost:3000",
      ].join('; '),
    );

    next();

  });

  /* =========================================================
     4. SWAGGER CONFIGURATION
  ========================================================= */
  const config = new DocumentBuilder()

    .setTitle('API Gestion Livres')

    .setDescription(
      'Documentation de l’API NestJS pour la gestion des livres, pages, audios et utilisateurs.',
    )

    .setVersion('1.0')

    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
      'access-token',
    )

    .build();

  const document =
    SwaggerModule.createDocument(
      app,
      config,
    );

  SwaggerModule.setup(
    'api',
    app,
    document,
    {
      swaggerOptions: {
        persistAuthorization: true,
      },
    },
  );

  /* =========================================================
     5. START SERVER
  ========================================================= */
  await app.listen(PORT);

  console.log(`
===================================================
  Serveur       → http://localhost:${PORT}
  Swagger       → http://localhost:${PORT}/api

  Uploads       → http://localhost:${PORT}/uploads/
  Images        → http://localhost:${PORT}/uploads/images/
  PDF           → http://localhost:${PORT}/uploads/pdf/
  Audio         → http://localhost:${PORT}/uploads/audio/
===================================================
  `);

}

void bootstrap();