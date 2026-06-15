import { QdrantClient } from '@qdrant/js-client-rest';

import type { QdrantPayload } from '@knowledge-agent/shared/types';

import { VECTOR_DIMENSION } from '../../config/constants.js';
import { env } from '../../config/env.js';
import type { EmbeddedChunk } from './embedder.js';

const qdrantClient = new QdrantClient({
  url: env.qdrantUrl,
});

export async function createCollection(collectionName: string): Promise<void> {
  const collectionExists = await qdrantClient.collectionExists(collectionName);
  if (collectionExists.exists) return;

  await qdrantClient.createCollection(collectionName, {
    vectors: {
      size: VECTOR_DIMENSION,
      distance: 'Cosine',
    },
  });
}

export async function storeEmbeddedChunks(
  collectionName: string,
  chunks: EmbeddedChunk[],
): Promise<void> {
  await qdrantClient.upsert(collectionName, {
    wait: true,
    points: chunks.map((chunk) => ({
      id: chunk.chunk.id,
      vector: chunk.vector,
      payload: toQdrantPayload(chunk) as unknown as Record<string, unknown>,
    })),
  });
}

function toQdrantPayload(embeddeChunk: EmbeddedChunk): QdrantPayload {
  return {
    documentId: embeddeChunk.chunk.documentId,
    chunkId: embeddeChunk.chunk.id,
    content: embeddeChunk.chunk.content,
    documentTitle: embeddeChunk.chunk.metadata.documentTitle,
    documentSource: embeddeChunk.chunk.metadata.documentSource,
    chunkIndex: embeddeChunk.chunk.index,
    tokenCount: embeddeChunk.chunk.tokenCount,
    startChar: embeddeChunk.chunk.metadata.startChar,
    endChar: embeddeChunk.chunk.metadata.endChar,
  };
}
