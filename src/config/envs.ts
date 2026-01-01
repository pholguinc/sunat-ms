import 'dotenv/config';
import * as joi from 'joi';

interface EnvVars {
  BASE_URL: string;
  PORT: number;
  DATABASE_URL: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: number;
  JWT_REFRESH_EXPIRES_IN: number;
  SWAGGER_ROUTE: string;
  NODE_ENV: string;
  SWAGGER_TITLE: string;
  SWAGGER_DESCRIPTION: string;
  SWAGGER_VERSION: string;
  SWAGGER_SERVERS: string[];
  REDIS_HOST: string;
  REDIS_PORT: number;
}

const envsSchema = joi
  .object({
    BASE_URL: joi.string().required(),
    PORT: joi.number().required(),
    DATABASE_URL: joi.string().required(),
    JWT_SECRET: joi.string().required(),
    JWT_EXPIRES_IN: joi.number().required(),
    JWT_REFRESH_EXPIRES_IN: joi.number().required(),
    SWAGGER_ROUTE: joi.string().required(),
    NODE_ENV: joi
      .string()
      .valid('local', 'development', 'production', 'test')
      .required(),
    SWAGGER_TITLE: joi.string().required(),
    SWAGGER_DESCRIPTION: joi.string().required(),
    SWAGGER_VERSION: joi.string().required(),
    SWAGGER_SERVERS: joi.array().items(joi.string()).required(),
  })
  .unknown(true);

const { error, value } = envsSchema.validate({
  BASE_URL: process.env.BASE_URL || 'http://localhost',
  PORT: process.env.PORT ? Number(process.env.PORT) : 3000,
  DATABASE_URL: process.env.DATABASE_URL || '',
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN,
  SWAGGER_ROUTE: process.env.SWAGGER_ROUTE,
  NODE_ENV: process.env.NODE_ENV,
  SWAGGER_TITLE: process.env.SWAGGER_TITLE,
  SWAGGER_DESCRIPTION: process.env.SWAGGER_DESCRIPTION,
  SWAGGER_VERSION: process.env.SWAGGER_VERSION,
  SWAGGER_SERVERS: process.env.SWAGGER_SERVERS
    ? process.env.SWAGGER_SERVERS.split(',').map((url) => url.trim())
    : ['http://localhost:4000'],
});

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

const envVars: EnvVars = value;

export const envs = {
  baseUrl: envVars.BASE_URL,
  port: envVars.PORT,
  databaseUrl: envVars.DATABASE_URL,
  jwtSecret: envVars.JWT_SECRET,
  jwtExpiresIn: envVars.JWT_EXPIRES_IN,
  jwtRefreshExpiresIn: envVars.JWT_REFRESH_EXPIRES_IN,
  swaggerRoute: envVars.SWAGGER_ROUTE,
  nodeEnv: envVars.NODE_ENV,
  swaggerTitle: envVars.SWAGGER_TITLE,
  swaggerDescription: envVars.SWAGGER_DESCRIPTION,
  swaggerVersion: envVars.SWAGGER_VERSION,
  swaggerServers: envVars.SWAGGER_SERVERS,
};
