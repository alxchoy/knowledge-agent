import type { Document, DocumentSource } from '@knowledge-agent/shared/types';

export interface DocumentLoader {
  load(input: DocumentSource): Promise<Document>;
}
