import { readFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';

import { remark } from 'remark';
import stripMarkdown from 'strip-markdown';

import type { Document, DocumentSource } from '@knowledge-agent/shared/types';

import type { DocumentLoader } from './types.js';

type MarkdownInput = Extract<DocumentSource, { type: 'markdown' }>;

export class MarkdownLoader implements DocumentLoader {
  private readonly markdownProcessor;

  constructor() {
    this.markdownProcessor = remark().use(stripMarkdown);
  }

  async load(input: MarkdownInput): Promise<Document> {
    let rawContent: string;
    let content: string;

    try {
      rawContent = await readFile(input.filePath, 'utf8');
      content = await this.getPlainContent(rawContent);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        throw new Error(`Markdown file not found: ${input.filePath}`, { cause: error });
      }
      throw error;
    }

    const title = this.getTitle(input, rawContent);

    return {
      id: crypto.randomUUID(),
      title,
      rawContent,
      content,
      source: input,
      metadata: {
        tags: [],
      },
      createdAt: new Date(),
    };
  }

  private getTitle(input: MarkdownInput, rawContent: string): string {
    const headingMatch = rawContent.match(/^#\s+(.+)$/m);
    const title = headingMatch
      ? headingMatch[1]?.trim() || ''
      : basename(input.filePath, extname(input.filePath));

    return title;
  }

  private async getPlainContent(rawContent: string): Promise<string> {
    const stripped = await this.markdownProcessor.process(rawContent);
    return stripped.toString();
  }
}
