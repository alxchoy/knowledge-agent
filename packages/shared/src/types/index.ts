export type DocumentSource = 'pdf' | 'url' | 'markdown' | 'plaintext';

export interface DocumentMetadata {
  sourceUrl: string;
  filePath: string;
  pageCount: string;
  author: string;
  tags: string[];
}

export interface Document {
  id: string;
  title: string;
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
