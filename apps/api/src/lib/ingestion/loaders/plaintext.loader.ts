import { readFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';

import type { Document, DocumentSource } from '@knowledge-agent/shared/types';

import type { DocumentLoader } from './types.js';

type PlaintextInput = Extract<DocumentSource, { type: 'plaintext' }>;

export class PlaintextLoader implements DocumentLoader {
  async load(input: PlaintextInput): Promise<Document> {
    let content: string;

    try {
      content = await readFile(input.filePath, 'utf8');
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        throw new Error(`File not found: ${input.filePath}`, { cause: error });
      } else {
        throw error;
      }
    }

    const title = basename(input.filePath, extname(input.filePath));

    return {
      id: crypto.randomUUID(),
      title,
      content,
      source: input,
      metadata: {
        tags: [],
      },
      createdAt: new Date(),
    };
  }
}
