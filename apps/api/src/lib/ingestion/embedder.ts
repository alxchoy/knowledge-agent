import { embedMany } from 'ai';

import type { DocumentChunk } from '@knowledge-agent/shared/types';

import { embeddingModel } from '../../config/ai.js';
import { EMBEDDING_BATCH_SIZE } from '../../config/constants.js';

export interface EmbeddedChunk {
  chunk: DocumentChunk;
  vector: number[];
}

export async function embedChunks(chunks: DocumentChunk[]): Promise<EmbeddedChunk[]> {
  const batchSize = EMBEDDING_BATCH_SIZE;
  const batches = toBatches(chunks, batchSize);

  const embeddedChunks: EmbeddedChunk[] = [];

  for (const batch of batches) {
    const { embeddings } = await embedMany({
      model: embeddingModel,
      values: batch.map((chunk) => chunk.content),
    });

    for (let i = 0; i < embeddings.length; i++) {
      const chunk = batch[i];
      const vector = embeddings[i];

      if (!chunk || !vector) {
        throw new Error(`Chunk or vector is undefined at index ${String(i)}`);
      }

      embeddedChunks.push({
        chunk,
        vector,
      });
    }
  }

  return embeddedChunks;
}

function toBatches(chunks: DocumentChunk[], batchSize: number): DocumentChunk[][] {
  const batches: DocumentChunk[][] = [];
  for (let i = 0; i < chunks.length; i += batchSize) {
    const batch = chunks.slice(i, i + batchSize);
    batches.push(batch);
  }
  return batches;
}
