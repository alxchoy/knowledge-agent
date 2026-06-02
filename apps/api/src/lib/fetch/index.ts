interface FetcherOptions extends RequestInit {
  timeoutMs?: number;
  retries?: number;
}

export async function fetchWithTimeout(
  url: string,
  options: FetcherOptions = {},
): Promise<Response> {
  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? 10000;
  const timeout = setTimeout(() => {
    controller.abort(new Error('Request timed out'));
  }, timeoutMs);

  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    return response;
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchWithRetry(url: string, options: FetcherOptions = {}): Promise<Response> {
  let response;

  try {
    response = await fetchWithTimeout(url, options);
    if (!response.ok) {
      throw new Error(`Request failed with status ${String(response.status)}`);
    }
    return response;
  } catch (error) {
    const retries = options.retries ?? 2;
    if (retries > 0 && isRetryable(error, response?.status)) {
      await delay(1000);
      return await fetchWithRetry(url, { ...options, retries: retries - 1 });
    }
    throw error;
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRetryable(error: unknown, status?: number): boolean {
  if (status !== undefined) return status >= 500 || status === 429;
  return error instanceof Error && error.name === 'AbortError';
}
