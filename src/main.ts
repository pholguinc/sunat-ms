import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CustomResponseInterceptor } from './utils/interceptors/custom-response.interceptor';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';
import { cwd } from 'process';
import { StaticAuthMiddleware } from './modules/auth/middlewares/static-auth.middleware';
import { JwtService } from '@nestjs/jwt';
import { ValidationPipe } from '@nestjs/common';
import { configureSwagger } from './config';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useGlobalInterceptors(new CustomResponseInterceptor());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: false, // Permite propiedades extra (no las remueve)
      forbidNonWhitelisted: false, // No lanza error si hay propiedades extra
      transform: true, // Transforma los payloads a instancias del DTO
    }),
  );

  const jwtService = app.get(JwtService);
  const staticAuth = new StaticAuthMiddleware(jwtService).use.bind(
    new StaticAuthMiddleware(jwtService),
  );

  // 🔒 Protege todas las rutas estáticas
  app.use('/boletas-cdr', staticAuth);
  app.use('/boletas-xml', staticAuth);
  app.use('/facturas-cdr', staticAuth);
  app.use('/facturas-xml', staticAuth);

  // 📁 Rutas de archivos estáticos
  app.useStaticAssets(join(cwd(), 'media/facturador/BOLETAS/CDR'), {
    prefix: '/boletas-cdr/',
  });
  app.useStaticAssets(join(cwd(), 'media/facturador/BOLETAS/FIRMADOS'), {
    prefix: '/boletas-xml/',
  });
  app.useStaticAssets(join(cwd(), 'media/facturador/FACTURAS/CDR'), {
    prefix: '/facturas-cdr/',
  });
  app.useStaticAssets(join(cwd(), 'media/facturador/FACTURAS/FIRMADOS'), {
    prefix: '/facturas-xml/',
  });


  app.setGlobalPrefix('api');
  configureSwagger(app);
  await app.listen(process.env.PORT || 3003);
}

bootstrap();
