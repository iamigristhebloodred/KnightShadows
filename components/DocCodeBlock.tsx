'use client';

import { useState } from 'react';
import { CheckIcon, CopyIcon } from './Icons';

export default function DocCodeBlock({
  code,
  lang = 'text',
}: {
  code: string;
  lang?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="my-5 overflow-hidden rounded-[8px] border border-[#27272a] bg-[#111113] text-[#f4f4f5]">
      <div className="flex items-center justify-between border-b border-[#27272a] bg-[#18181b] px-4 py-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#a1a1aa]" translate="no">
          {lang || 'text'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Copied code block' : 'Copy code block'}
          className={`inline-flex min-h-[28px] items-center gap-1.5 rounded-[5px] border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors duration-150 cursor-pointer ${
            copied
              ? 'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#4ade80]'
              : 'border-[#27272a] bg-[#111113] text-[#d4d4d8] hover:border-[#52525b] hover:text-white'
          }`}
        >
          {copied ? (
            <>
              <CheckIcon className="h-3 w-3" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <CopyIcon className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto ks-no-scrollbar p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-[#e4e4e7]">
        <code translate="no">{code}</code>
      </pre>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Code copied to clipboard' : ''}
      </span>
    </div>
  );
}
