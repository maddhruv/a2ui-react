"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

// Simple JSON syntax highlighter - no external dependencies
function highlightJSON(json: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Match strings, numbers, booleans, null, and property keys
  const regex = /("(?:\\.|[^"\\])*")\s*:|("(?:\\.|[^"\\])*")|(true|false|null)|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(json)) !== null) {
    // Add unmatched text (braces, commas, whitespace)
    if (match.index > lastIndex) {
      nodes.push(
        <span key={`t-${lastIndex}`} className="text-zinc-400">
          {json.slice(lastIndex, match.index)}
        </span>
      );
    }

    if (match[1] !== undefined) {
      // Property key
      nodes.push(
        <span key={`k-${match.index}`}>
          <span className="text-sky-300">{match[1]}</span>
          <span className="text-zinc-400">:</span>
        </span>
      );
    } else if (match[2] !== undefined) {
      // String value
      nodes.push(
        <span key={`s-${match.index}`} className="text-amber-300">
          {match[2]}
        </span>
      );
    } else if (match[3] !== undefined) {
      // Boolean or null
      nodes.push(
        <span key={`b-${match.index}`} className="text-violet-400">
          {match[3]}
        </span>
      );
    } else if (match[4] !== undefined) {
      // Number
      nodes.push(
        <span key={`n-${match.index}`} className="text-emerald-400">
          {match[4]}
        </span>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  // Trailing text
  if (lastIndex < json.length) {
    nodes.push(
      <span key={`t-${lastIndex}`} className="text-zinc-400">
        {json.slice(lastIndex)}
      </span>
    );
  }

  return nodes;
}

function highlightTSX(code: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Match keywords, strings, JSX tags, comments, types
  const regex = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(import|from|export|default|function|return|const|let|var|if|else|async|await|new|typeof|interface|type)\b|(<\/?[\w.]+(?:\s|>|\/?>))|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(\{[\w./?]+\})/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <span key={`t-${lastIndex}`} className="text-zinc-300">
          {code.slice(lastIndex, match.index)}
        </span>
      );
    }

    if (match[1] !== undefined) {
      // Comment
      nodes.push(
        <span key={`c-${match.index}`} className="text-zinc-500 italic">
          {match[1]}
        </span>
      );
    } else if (match[2] !== undefined) {
      // Keyword
      nodes.push(
        <span key={`k-${match.index}`} className="text-violet-400">
          {match[2]}
        </span>
      );
    } else if (match[3] !== undefined) {
      // JSX tag
      nodes.push(
        <span key={`j-${match.index}`} className="text-sky-300">
          {match[3]}
        </span>
      );
    } else if (match[4] !== undefined) {
      // String
      nodes.push(
        <span key={`s-${match.index}`} className="text-amber-300">
          {match[4]}
        </span>
      );
    } else if (match[5] !== undefined) {
      // Expression in braces
      nodes.push(
        <span key={`e-${match.index}`} className="text-emerald-400">
          {match[5]}
        </span>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < code.length) {
    nodes.push(
      <span key={`t-${lastIndex}`} className="text-zinc-300">
        {code.slice(lastIndex)}
      </span>
    );
  }

  return nodes;
}

interface CodeBlockProps {
  code: string;
  language?: "json" | "jsonl" | "tsx" | "typescript" | "bash";
  title?: string;
  showLineNumbers?: boolean;
}

export function CodeBlock({ code, language = "json", title, showLineNumbers = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.split("\n");
  const isJSON = language === "json" || language === "jsonl";

  return (
    <div className="group relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
      {title && (
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2">
          <span className="text-xs font-medium text-zinc-400">{title}</span>
          <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-mono text-zinc-500 uppercase">
            {language}
          </span>
        </div>
      )}
      <div className="relative">
        <button
          onClick={handleCopy}
          className="absolute right-3 top-3 z-10 rounded-md border border-zinc-700 bg-zinc-800 p-1.5 text-zinc-400 opacity-0 transition-opacity hover:bg-zinc-700 hover:text-zinc-200 group-hover:opacity-100"
          aria-label="Copy code"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
        <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
          <code>
            {showLineNumbers
              ? lines.map((line, i) => (
                  <div key={i} className="flex">
                    <span className="mr-4 inline-block w-8 shrink-0 select-none text-right text-zinc-600">
                      {i + 1}
                    </span>
                    <span>{isJSON ? highlightJSON(line) : highlightTSX(line)}</span>
                  </div>
                ))
              : isJSON
                ? highlightJSON(code)
                : highlightTSX(code)
            }
          </code>
        </pre>
      </div>
    </div>
  );
}
