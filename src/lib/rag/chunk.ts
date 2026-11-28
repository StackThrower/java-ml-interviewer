export interface Chunk {
  /** Heading path inside the document, e.g. "Java Concurrency › volatile". */
  heading: string;
  content: string;
}

interface Section {
  headings: string[];
  lines: string[];
}

/** Splits Markdown (or plain text) into sections by heading, ignoring "#" lines inside code fences. */
function sections(text: string): Section[] {
  const out: Section[] = [];
  const stack: string[] = [];
  let current: Section = { headings: [], lines: [] };
  let inFence = false;

  for (const line of text.replace(/\r\n?/g, "\n").split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    const m = !inFence && /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (m) {
      out.push(current);
      const depth = m[1].length;
      stack.length = Math.min(stack.length, depth - 1);
      stack[depth - 1] = m[2];
      current = { headings: stack.filter(Boolean), lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  out.push(current);
  return out;
}

/** Hard-splits one oversized paragraph on sentence boundaries, then on characters. */
function splitLong(p: string, max: number): string[] {
  if (p.length <= max) return [p];
  const parts: string[] = [];
  let buf = "";
  for (const sentence of p.split(/(?<=[.!?])\s+/)) {
    if (buf && buf.length + sentence.length + 1 > max) {
      parts.push(buf);
      buf = "";
    }
    if (sentence.length > max) {
      for (let i = 0; i < sentence.length; i += max) parts.push(sentence.slice(i, i + max));
    } else {
      buf = buf ? `${buf} ${sentence}` : sentence;
    }
  }
  if (buf) parts.push(buf);
  return parts;
}

/**
 * Heading-aware chunking: each section is packed paragraph by paragraph up to `maxChars`.
 * When a section spans several chunks, the next one repeats the previous paragraph for context.
 */
export function chunkDocument(text: string, maxChars: number): Chunk[] {
  const chunks: Chunk[] = [];
  for (const s of sections(text)) {
    const heading = s.headings.join(" › ");
    const paragraphs = s.lines
      .join("\n")
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean)
      .flatMap((p) => splitLong(p, maxChars));
    if (paragraphs.length === 0) continue;

    let buf: string[] = [];
    let len = 0;
    for (const p of paragraphs) {
      if (buf.length && len + p.length + 2 > maxChars) {
        chunks.push({ heading, content: buf.join("\n\n") });
        const overlap = buf[buf.length - 1];
        buf = overlap.length + p.length + 2 <= maxChars ? [overlap] : [];
        len = buf.reduce((n, x) => n + x.length + 2, 0);
      }
      buf.push(p);
      len += p.length + 2;
    }
    if (buf.length) chunks.push({ heading, content: buf.join("\n\n") });
  }
  return chunks;
}
