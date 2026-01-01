import { SwaggerConfig } from "./swagger.interface";


/* This code snippet is defining a constant `SWAGGER_CONFIG` of type `SwaggerConfig`. It is an object
that contains properties such as `title`, `description`, `version`, `tags`, `route`, and `servers`. */
export const SWAGGER_CONFIG: SwaggerConfig = {
  title: process.env.SWAGGER_TITLE || 'SUNAT Microservice API',
  description: process.env.SWAGGER_DESCRIPTION || 'API for generating, signing, and sending electronic documents to SUNAT (Facturas, Boletas, Notas de Crédito). Compliant with UBL 2.1 and OSE/SUNAT standards.',
  version: process.env.SWAGGER_VERSION || '1.0.0',
  tags: [],
  route: process.env.SWAGGER_ROUTE || '/docs',
  servers: [process.env.SWAGGER_SERVER || 'http://localhost:3000'],
};
