const requireEnv = (key: string): string => {
  const value = process.env[key];
  if (value === undefined || value === '') {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

export const env = {
  // anthropicApiKey: requireEnv('ANTHROPIC_API_KEY'),
  openAiKey: requireEnv('OPENAI_API_KEY'),
  port: Number(process.env['PORT'] ?? 3001),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  qdrantUrl: requireEnv('QDRANT_URL'),
};
