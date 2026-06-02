import type { Document, DocumentSource } from '@knowledge-agent/shared/types';

import { MarkdownLoader } from './loaders/markdown.loader.js';
import { PdfLoader } from './loaders/pdf.loader.js';
import { PlaintextLoader } from './loaders/plaintext.loader.js';
import type { DocumentLoader } from './loaders/types.js';
import { UrlLoader } from './loaders/url.loader.js';

function getLoader(input: DocumentSource): DocumentLoader {
  switch (input.type) {
    case 'plaintext':
      return new PlaintextLoader();
    case 'markdown':
      return new MarkdownLoader();
    case 'pdf':
      return new PdfLoader();
    case 'url':
      return new UrlLoader();
  }
}

export async function loadDocument(input: DocumentSource): Promise<Document> {
  const loader = getLoader(input);
  return loader.load(input);
}
