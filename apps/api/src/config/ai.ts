import { createOpenAI } from '@ai-sdk/openai';
import type { EmbeddingModel } from 'ai';

import { EMBEDDING_MODEL } from './constants.js';
import { env } from './env.js';

const openai = createOpenAI({
  apiKey: env.openAiKey,
});

export const embeddingModel: EmbeddingModel = openai.embedding(EMBEDDING_MODEL);
