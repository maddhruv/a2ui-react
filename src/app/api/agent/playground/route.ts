import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.text();

  // Echo back the messages as a JSONL stream
  const encoder = new TextEncoder();
  const lines = body.split("\n").filter((l) => l.trim());

  const stream = new ReadableStream({
    async start(controller) {
      for (const line of lines) {
        controller.enqueue(encoder.encode(line + "\n"));
        // Small delay between messages to simulate streaming
        await new Promise((r) => setTimeout(r, 50));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson",
      "Cache-Control": "no-cache",
    },
  });
}
