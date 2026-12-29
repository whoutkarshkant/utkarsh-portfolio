"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText("utkarshkantkhare@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 font-semibold text-cream transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
    >
      {copied ? (
        <>
          <Check size={18} aria-hidden className="text-lime" /> Copied
        </>
      ) : (
        <>
          <Copy size={18} aria-hidden /> Copy email
        </>
      )}
    </button>
  );
}
