type RawEnv = Record<string, unknown>;

function requireString(env: RawEnv, key: string, fallback?: string): string {
  const value = env[key];

  if (typeof value === 'string' && value.trim().length > 0) {
    return value;
  }

  if (fallback !== undefined) {
    return fallback;
  }

  throw new Error(`Missing required environment variable: ${key}`);
}

export function validateEnv(env: RawEnv) {
  const port = Number(env.PORT ?? 3001);

  if (Number.isNaN(port) || port <= 0) {
    throw new Error('PORT must be a positive number');
  }

  return {
    PORT: port,
    DATABASE_URL: requireString(env, 'DATABASE_URL'),
    JWT_ACCESS_SECRET: requireString(env, 'JWT_ACCESS_SECRET'),
    JWT_REFRESH_SECRET: requireString(env, 'JWT_REFRESH_SECRET'),
    GEMINI_API_KEY: requireString(env, 'GEMINI_API_KEY', ''),
    CORS_ORIGIN: requireString(env, 'CORS_ORIGIN', 'http://localhost:3000'),
  };
}
