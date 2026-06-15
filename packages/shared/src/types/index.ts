export type DocumentSource =
  | { type: 'pdf'; filePath: string; pageCount?: number }
  | { type: 'url'; sourceUrl: string }
  | { type: 'markdown'; filePath: string }
  | { type: 'plaintext'; filePath: string };

export interface DocumentMetadata {
  pageCount?: number;
  author?: string;
  tags: string[];
}

export interface Document {
  id: string;
  title: string;
  rawContent?: string;
  content: string;
  source: DocumentSource;
  metadata: DocumentMetadata;
  createdAt: Date;
}

export interface DocumentChunkMetadata {
  documentTitle: string;
  documentSource: DocumentSource;
  startChar: number;
  endChar: number;
}

export interface DocumentChunk {
  id: string;
  documentId: string;
  content: string;
  index: number;
  tokenCount: number;
  metadata: DocumentChunkMetadata;
}

export interface Citation {
  chunkId: string;
  documentId: string;
  documentTitle: string;
  relevanceScore: number;
  excerpt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  citations: Citation[];
  createdAt: Date;
}

export interface ApiResponse<T> {
  data: T;
  error: null;
}

export interface ApiError {
  data: null;
  error: {
    code: string;
    message: string;
  };
}

export type ApiResult<T> = ApiResponse<T> | ApiError;

export interface QdrantPayload {
  documentId: string;
  chunkId: string;
  content: string;
  documentTitle: string;
  documentSource: DocumentSource;
  chunkIndex: number;
  startChar: number;
  endChar: number;
  tokenCount: number;
}

export interface QdrantPoint {
  id: string;
  vector: number[];
  payload: QdrantPayload;
}

export interface RetrievedChunk {
  payload: QdrantPayload;
  score: number;
}
