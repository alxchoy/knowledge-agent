import { encodingForModel } from 'js-tiktoken';

import type { Document, DocumentChunk } from '@knowledge-agent/shared/types';

interface ChunkerOptions {
  chunkSize: number;
  chunkOverlap?: number;
}

const encoder = encodingForModel('text-embedding-3-small');
const SEPARATORS = ['\n\n', '\n', '. ', ' '];

export function chunkDocument(document: Document, options: ChunkerOptions): DocumentChunk[] {
  const { chunkSize, chunkOverlap = 50 } = options;
  const segments = splitRecursively(document.content, SEPARATORS, chunkSize);
  console.log('SEGMENTS:: ', segments);
  const chunks = mergeSegmentsIntoChunks(segments, chunkSize, chunkOverlap);

  return chunks.map((content, index) => ({
    id: crypto.randomUUID(),
    documentId: document.id,
    content,
    index,
    tokenCount: countTokens(content),
    metadata: {
      documentTitle: document.title,
      documentSource: document.source,
      startChar: document.content.indexOf(content),
      endChar: document.content.indexOf(content) + content.length,
    },
  }));
}

function mergeSegmentsIntoChunks(
  segments: string[],
  chunkSize: number,
  chunkOverlap: number,
): string[] {
  const chunks: string[] = [];
  let currentChunk = '';

  for (const segment of segments) {
    if (countTokens(currentChunk + segment) <= chunkSize) {
      currentChunk += segment;
    } else {
      const tokenIds = encoder.encode(currentChunk);
      const overlapTokens = tokenIds.slice(-chunkOverlap);
      const overlapText = encoder.decode(overlapTokens);
      chunks.push(currentChunk);
      const newChunk = overlapText + segment;
      currentChunk = countTokens(newChunk) <= chunkSize ? newChunk : segment;
    }
  }

  if (currentChunk) chunks.push(currentChunk);
  return chunks;
}

function splitRecursively(text: string, separators: string[], chunkSize: number): string[] {
  if (countTokens(text) <= chunkSize) return [text];
  if (separators.length === 0) {
    const mid = Math.floor(text.length / 2);
    return [text.slice(0, mid), text.slice(mid)];
  }

  const [separator, ...remainingSeparators] = separators;
  const segments = text.split(String(separator)).filter((s) => s.trim().length > 0);

  return segments.flatMap((segment) =>
    countTokens(segment) <= chunkSize
      ? [segment]
      : splitRecursively(segment, remainingSeparators, chunkSize),
  );
}

function countTokens(text: string): number {
  return encoder.encode(text).length;
}
