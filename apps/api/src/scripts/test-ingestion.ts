import { chunkDocument } from '../lib/ingestion/chunker.js';
import { embedChunks } from '../lib/ingestion/embedder.js';
import { loadDocument } from '../lib/ingestion/index.js';
import { createCollection, storeEmbeddedChunks } from '../lib/ingestion/vector-store.js';

const filePath = process.argv[2];

if (!filePath) {
  console.error('Usage: tsx src/scripts/test-ingestion.ts <file-path>');
  process.exit(1);
}

const input = {
  type: 'plaintext' as const,
  filePath,
};

async function main(): Promise<void> {
  console.log(`\n📄 Loading document: ${input.filePath}`);
  const document = await loadDocument(input);

  console.log(`\n✅ Document loaded:`);
  console.log(`   Title: ${document.title}`);
  console.log(`   Content length: ${String(document.content.length)} chars`);

  console.log(`\n✂️  Chunking document...`);
  const chunks = chunkDocument(document, {
    chunkSize: 512,
    chunkOverlap: 50,
  });

  console.log(`\n✅ ${String(chunks.length)} chunks produced:\n`);
  chunks.forEach((chunk, i) => {
    console.log(`--- Chunk ${String(i + 1)} (${String(chunk.tokenCount)} tokens) ---`);
    console.log(chunk.content.slice(0, 200) + (chunk.content.length > 200 ? '...' : ''));
    console.log();
  });

  const embedded = await embedChunks(chunks);
  console.log(`\n🔢 Embeddings generated:`);
  console.log(`   Chunks embedded: ${String(embedded.length)}`);
  console.log(`   Vector dimensions: ${String(embedded[0]?.vector.length)}`);

  await createCollection('chunks');
  await storeEmbeddedChunks('chunks', embedded);
  console.log(`\n✅ Stored ${String(embedded.length)} chunks in Qdrant`);
}

main().catch((error: unknown) => {
  console.error('❌ Error:', error);
  process.exit(1);
});
