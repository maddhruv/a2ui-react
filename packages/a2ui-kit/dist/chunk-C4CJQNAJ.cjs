'use strict';

var chunkATFTZLXK_cjs = require('./chunk-ATFTZLXK.cjs');

// src/stream/jsonl-reader.ts
function parseJSONLStream(reader) {
  return chunkATFTZLXK_cjs.__asyncGenerator(this, null, function* () {
    var _a;
    const decoder = new TextDecoder();
    let buffer = "";
    while (true) {
      const { done, value } = yield new chunkATFTZLXK_cjs.__await(reader.read());
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = (_a = lines.pop()) != null ? _a : "";
      for (const line of lines) {
        const trimmed2 = line.trim();
        if (!trimmed2) continue;
        try {
          const message = JSON.parse(trimmed2);
          yield message;
        } catch (e) {
          console.warn("[A2UI] Failed to parse JSONL line:", trimmed2);
        }
      }
    }
    const trimmed = buffer.trim();
    if (trimmed) {
      try {
        yield JSON.parse(trimmed);
      } catch (e) {
        console.warn("[A2UI] Failed to parse final JSONL line:", trimmed);
      }
    }
  });
}

exports.parseJSONLStream = parseJSONLStream;
