/**
 * JSONL (JSON Lines) stream parser for A2UI messages.
 * Parses a ReadableStream into individual A2UI message objects.
 */

import { A2UIMessage } from "../schema";

export async function* parseJSONLStream(
  reader: ReadableStreamDefaultReader<Uint8Array>
): AsyncGenerator<A2UIMessage> {
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      try {
        const message = JSON.parse(trimmed) as A2UIMessage;
        yield message;
      } catch {
        console.warn("[A2UI] Failed to parse JSONL line:", trimmed);
      }
    }
  }

  // Handle remaining buffer
  const trimmed = buffer.trim();
  if (trimmed) {
    try {
      yield JSON.parse(trimmed) as A2UIMessage;
    } catch {
      console.warn("[A2UI] Failed to parse final JSONL line:", trimmed);
    }
  }
}
