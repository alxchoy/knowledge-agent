import { serve } from '@hono/node-server';
import { Hono } from 'hono';

import { env } from './config/env.js';
import { chatRoute } from './routes/chat.js';
import { healthRoute } from './routes/health.js';

const app = new Hono();

app.route('/health', healthRoute);
app.route('/chat', chatRoute);

app.onError((err, c) => {
  console.error('[API Error]', err);
  return c.json({ error: { code: 'INTERNAL_SERVER_ERROR', message: err.message } }, 500);
});

serve({ fetch: app.fetch, port: env.port }, (info) => {
  console.log(`Server is running on localhost port: ${String(info.port)}`);
});
