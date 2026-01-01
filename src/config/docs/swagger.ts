import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { SWAGGER_CONFIG } from './swagger.config';


export function configureSwagger(app: INestApplication): void {
  const configService = app.get(ConfigService);
  const options = new DocumentBuilder()
    .setTitle(configService.get<string>('SWAGGER_TITLE', SWAGGER_CONFIG.title))
    .setDescription(
      configService.get<string>(
        'SWAGGER_DESCRIPTION',
        SWAGGER_CONFIG.description,
      ),
    )
    .setVersion(
      configService.get<string>('SWAGGER_VERSION', SWAGGER_CONFIG.version),
    )
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Introduce tu token JWT en el header Authorization',
      },
      'JWT-auth',
    );

  // Servidores disponibles
  const serversEnv = configService.get<string>(
    'SWAGGER_SERVERS',
    'http://localhost:3000',
  );
  const servers = serversEnv.split(',').filter((url) => url.trim() !== '');
  servers.forEach((url, index) =>
    options.addServer(url, `Server ${index + 1}`),
  );

  // 🚀 Generar documento OpenAPI
  const document = SwaggerModule.createDocument(app, options.build(), {
    deepScanRoutes: true,
  });

  // Ruta configurable (default: /docs)
  let scalarRoute = configService.get<string>('SWAGGER_ROUTE', '/docs');

  if (!scalarRoute.startsWith('/')) {
    scalarRoute = `/${scalarRoute}`;
  }

  // 🚀 Interfaz moderna Scalar
  app.use(
    scalarRoute,
    apiReference({
      theme: 'kepler',
      darkMode: true,
      layout: 'modern',
      content: document
    }),
  );
}
