/**
 * RFC 6901 JSON Pointer implementation.
 * Supports get, set, and remove operations on nested objects.
 */

function decode(token: string): string {
  return token.replace(/~1/g, "/").replace(/~0/g, "~");
}

function parsePointer(pointer: string): string[] {
  if (pointer === "" || pointer === "/") return [];
  if (!pointer.startsWith("/")) {
    throw new Error(`Invalid JSON Pointer: "${pointer}" must start with "/"`);
  }
  return pointer.slice(1).split("/").map(decode);
}

export function get(obj: unknown, pointer: string): unknown {
  if (pointer === "") return obj;
  const tokens = parsePointer(pointer);
  let current: unknown = obj;
  for (const token of tokens) {
    if (current === null || current === undefined) return undefined;
    if (typeof current === "object") {
      current = (current as Record<string, unknown>)[token];
    } else {
      return undefined;
    }
  }
  return current;
}

export function set(obj: unknown, pointer: string, value: unknown): unknown {
  if (pointer === "") return value;
  const tokens = parsePointer(pointer);
  return setRecursive(obj ?? {}, tokens, 0, value);
}

function setRecursive(
  current: unknown,
  tokens: string[],
  index: number,
  value: unknown
): unknown {
  if (index === tokens.length) return value;

  const token = tokens[index];
  const currentObj =
    typeof current === "object" && current !== null ? current : {};
  const next = (currentObj as Record<string, unknown>)[token];
  const updated = setRecursive(next, tokens, index + 1, value);

  if (Array.isArray(currentObj)) {
    const copy = [...currentObj];
    copy[Number(token)] = updated;
    return copy;
  }

  return { ...(currentObj as Record<string, unknown>), [token]: updated };
}

export function remove(obj: unknown, pointer: string): unknown {
  if (pointer === "") return undefined;
  const tokens = parsePointer(pointer);
  return removeRecursive(obj, tokens, 0);
}

function removeRecursive(
  current: unknown,
  tokens: string[],
  index: number
): unknown {
  if (current === null || current === undefined || typeof current !== "object") {
    return current;
  }

  const token = tokens[index];

  if (index === tokens.length - 1) {
    if (Array.isArray(current)) {
      const copy = [...current];
      copy.splice(Number(token), 1);
      return copy;
    }
    const { [token]: _, ...rest } = current as Record<string, unknown>;
    return rest;
  }

  const next = (current as Record<string, unknown>)[token];
  const updated = removeRecursive(next, tokens, index + 1);

  if (Array.isArray(current)) {
    const copy = [...current];
    copy[Number(token)] = updated;
    return copy;
  }

  return { ...(current as Record<string, unknown>), [token]: updated };
}
