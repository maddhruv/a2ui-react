import { A2UIMessage } from "@/lib/a2ui";

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function createA2UIStream(
  messages: Array<{ message: A2UIMessage; delay?: number }>
): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for (const { message, delay } of messages) {
        if (delay) await sleep(delay);
        controller.enqueue(encoder.encode(JSON.stringify(message) + "\n"));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson",
      "Cache-Control": "no-cache",
      "Transfer-Encoding": "chunked",
    },
  });
}
