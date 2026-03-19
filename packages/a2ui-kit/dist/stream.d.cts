import { A as A2UIMessage } from './messages-aKhel_EY.cjs';
import 'zod';

/**
 * JSONL (JSON Lines) stream parser for A2UI messages.
 * Parses a ReadableStream into individual A2UI message objects.
 */

declare function parseJSONLStream(reader: ReadableStreamDefaultReader<Uint8Array>): AsyncGenerator<A2UIMessage>;

export { parseJSONLStream };
