import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CustomResponseInterceptor } from './utils/interceptors/custom-response.interceptor';
import { GlobalExceptionFilter } from './utils/filters/http-exception.filter';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { configureSwagger } from './config';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useGlobalInterceptors(new CustomResponseInterceptor());
  app.useGlobalFilters(new GlobalExceptionFilter()); // Register Global Filter
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: false, // Permite propiedades extra (no las remueve)
      forbidNonWhitelisted: false, // No lanza error si hay propiedades extra
      transform: true, // Transforma los payloads a instancias del DTO
      transformOptions: {
        enableImplicitConversion: true, // Convierte query params automáticamente (string -> number)
      },
    }),
  );

  app.enableCors();

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.setGlobalPrefix('api');
  configureSwagger(app);
  await app.listen(process.env.PORT || 3003);
}

bootstrap();
