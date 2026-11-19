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
    <div className="my-5 overflow-hidden rounded-[10px] border border-[#1c2d3f] bg-[#04070c] text-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#1c2d3f] bg-[#0c1320] px-4 py-2">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
          {lang || 'text'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Copied code' : 'Copy code'}
          className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
            copied
              ? 'border-[#34d399] bg-[#34d399]/15 text-[#34d399]'
              : 'border-[#1c2d3f] bg-[#132030] text-[#cbd5e1] hover:border-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#030b14]'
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
      <pre className="overflow-x-auto ks-no-scrollbar p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-[#cbd5e1]">
        <code>{code}</code>
      </pre>
    </div>
  );
}