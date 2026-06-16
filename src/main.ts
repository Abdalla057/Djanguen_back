/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */

import { NestFactory } from '@nestjs/core';

import { NestExpressApplication } from '@nestjs/platform-express';

import { AppModule } from './app.module';

import { join } from 'path';

/* ================= SWAGGER ================= */
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

/* =========================================================
   CONFIGURATION
========================================================= */
const PORT = 3000;

const CORS_OPTIONS = {
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
    'https://n6m1dllv-5173.euw.devtunnels.ms'
  ],

  credentials: true,
};

/* =========================================================
   BOOTSTRAP
========================================================= */
async function bootstrap() {

  /* =========================================================
     CREATE APP
  ========================================================= */
  const app =await NestFactory.create<NestExpressApplication>( AppModule, );

  /* =========================================================
     ENABLE CORS
  ========================================================= */
  app.enableCors(CORS_OPTIONS);

  /* =========================================================
     GLOBAL VALIDATION PIPE
  ========================================================= */
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  /* =========================================================
     STATIC FILES
     Accessible via:
     http://localhost:3000/uploads/nom-fichier
  ========================================================= */
  app.useStaticAssets( join(process.cwd(), 'uploads'),
    {
      prefix: '/uploads/',
    },
  );

  /* =========================================================
     CONTENT SECURITY POLICY
  ========================================================= */
  app.use((req, res, next) => {res.setHeader('Content-Security-Policy',
      [ "default-src 'self'",

        "script-src 'self' 'unsafe-inline'",

        "style-src 'self' 'unsafe-inline'",

        "img-src 'self' data: blob: http://localhost:3000",

        "media-src 'self' blob: http://localhost:3000",
      ].join('; '),
    );

    next();
  });

  /* =========================================================
     SWAGGER CONFIGURATION
  ========================================================= */
  const swaggerConfig =new DocumentBuilder().setTitle('API Gestion Livres').setDescription(
        'Documentation API NestJS : livres, pages, audios, utilisateurs',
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

  const swaggerDocument =SwaggerModule.createDocument(app,swaggerConfig,);

  SwaggerModule.setup('api',app,swaggerDocument,{
      swaggerOptions: {
        persistAuthorization: true,
      },
    },
  );

  /* =========================================================
     START SERVER
  ========================================================= */
  await app.listen(PORT);

  console.log(`
===========================================================
🚀 Serveur lancé
-----------------------------------------------------------
📍 API       : http://localhost:${PORT}
📘 Swagger  : http://localhost:${PORT}/api
📁 Uploads  : http://localhost:${PORT}/uploads
===========================================================
  `);
}

/* =========================================================
   RUN APPLICATION
========================================================= */
void bootstrap();