import { Readability } from '@mozilla/readability';
import { JSDOM } from 'jsdom';

import type { Document, DocumentSource } from '@knowledge-agent/shared/types';

import { fetchWithRetry } from '../../fetch/index.js';
import type { DocumentLoader } from './types.js';

type UrlInput = Extract<DocumentSource, { type: 'url' }>;

export class UrlLoader implements DocumentLoader {
  async load(input: UrlInput): Promise<Document> {
    let response: Response;

    try {
      response = await fetchWithRetry(input.sourceUrl);
    } catch (error) {
      throw new Error(`Failed to fetch URL: ${String(error)}`, { cause: error });
    }

    const contentType = response.headers.get('content-type');
    if (contentType && !contentType.includes('text/html')) {
      throw new Error(`[DocumentLoader] Unsupported content type: ${contentType}`);
    }

    const rawContent = await response.text();
    const [content, title] = this.getPlainContentAndtitle(input, rawContent);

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

  private getPlainContentAndtitle(input: UrlInput, rawContent: string): [string, string] {
    const dom = new JSDOM(rawContent, { url: input.sourceUrl });
    const reader = new Readability(dom.window.document);
    const result = reader.parse();
    if (!result) {
      throw new Error('[DocumentLoader] Failed to parse content');
    }
    return [result.textContent ?? rawContent, result.title ?? new URL(input.sourceUrl).hostname];
  }
}
