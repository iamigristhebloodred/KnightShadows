'use client';

import { useState } from 'react';
import { CheckIcon, CopyIcon } from './Icons';

export default function CopyCode({
  command,
  prompt = '$',
  className = '',
}: {
  command: string;
  prompt?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  };

  return (
    <div
      className={`flex w-full min-w-0 items-center justify-between gap-3 rounded-[7px] border border-[#27272a] bg-[#111113] px-3.5 py-2.5 sm:px-4 text-left font-mono text-xs sm:text-[13px] text-[#f4f4f5] ${className}`}
    >
      <div className="relative flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto ks-no-scrollbar pr-2">
        <span className="select-none shrink-0 font-semibold text-[#60a5fa]" aria-hidden="true">
          {prompt}
        </span>
        <code className="whitespace-nowrap text-[#f4f4f5]" translate="no">
          {command}
        </code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? 'Copied command to clipboard' : `Copy command: ${command}`}
        className={`flex min-h-[30px] shrink-0 items-center gap-1.5 rounded-[5px] border px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 cursor-pointer ${
          copied
            ? 'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#4ade80]'
            : 'border-[#27272a] bg-[#18181b] text-[#d4d4d8] hover:border-[#52525b] hover:text-white'
        }`}
      >
        {copied ? (
          <>
            <CheckIcon className="h-3.5 w-3.5" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <CopyIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Copy</span>
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Command copied to clipboard' : ''}
      </span>
    </div>
  );
}
