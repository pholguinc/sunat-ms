import { registerAs } from "@nestjs/config";

export default registerAs('redis', () => {
  const host = process.env.REDIS_HOST || 'localhost';
  const port = parseInt(process.env.REDIS_PORT || '6379', 10);

  console.log('🔍 Cargando configuración Redis:', { host, port });

  return {
    host,
    port,
    ttl: 600000,
  };
});
  