import { Hono } from 'hono';
import { convertToModelMessages, streamText } from 'ai';
import type { UIMessage } from 'ai';
import { openai } from '@ai-sdk/openai';
import { z } from 'zod';

export const chatRoute = new Hono();

const chatReqSchema = z.object({
  messages: z.array(z.custom<UIMessage>()).min(1),
});

chatRoute.post('/stream', async (c) => {
  const body = await c.req.json<unknown>();
  const parsed = chatReqSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      {
        data: null,
        error: { code: 'VALIDATION_ERROR', message: z.treeifyError(parsed.error) },
      },
      400,
    );
  }

  const result = streamText({
    model: openai('gpt-4o-mini'),
    system: 'You are a helpful knowledge assistant',
    messages: await convertToModelMessages(parsed.data.messages),
  });

  return result.toUIMessageStreamResponse();
});
