import { readFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';

import { PDFParse } from 'pdf-parse';
import { z } from 'zod';

import type { Document, DocumentSource } from '@knowledge-agent/shared/types';

import type { DocumentLoader } from './types.js';

type PdfInput = Extract<DocumentSource, { type: 'pdf' }>;

const PdfInfoSchema = z.object({
  total: z.number(),
  info: z
    .object({
      title: z.string().optional(),
      Author: z.string().optional(),
    })
    .optional(),
});

export class PdfLoader implements DocumentLoader {
  async load(input: PdfInput): Promise<Document> {
    let buffer: Buffer;

    try {
      buffer = await readFile(input.filePath);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        throw new Error(`Pdf file not found: ${input.filePath}`, { cause: error });
      }
      throw error;
    }

    const parser = new PDFParse({ data: buffer });

    try {
      const textResult = await parser.getText();
      const infoResult = PdfInfoSchema.parse(await parser.getInfo({ parsePageInfo: true }));
      const rawTitle = infoResult.info?.title?.trim();
      const title = rawTitle || basename(input.filePath, extname(input.filePath));
      const author = infoResult.info?.Author?.trim() || '';

      return {
        id: crypto.randomUUID(),
        title,
        content: textResult.text,
        source: input,
        metadata: {
          pageCount: infoResult.total,
          author,
          tags: [],
        },
        createdAt: new Date(),
      };
    } catch (error) {
      throw new Error('Failed to parse pdf', { cause: error });
    } finally {
      await parser.destroy();
    }
  }
}
