"use client";

import React from "react";
import Link from "next/link";
import { PlatformId } from "@/data/catalog";

interface MachinePageActionsProps {
  platformId: PlatformId;
  shortName: string;
}

export default function MachinePageActions({
  platformId,
  shortName,
}: MachinePageActionsProps) {
  const triggerQuotePrefill = (urgency: string, focusId: string) => {
    window.dispatchEvent(
      new CustomEvent("3j:prefill-quote", {
        detail: {
          platform: platformId,
          urgency,
          message: `${shortName} (${platformId}) — ${urgency}`,
        },
      })
    );
    const target = document.getElementById("quote-request");
    if (target) target.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const el = document.getElementById(focusId);
      if (el) el.focus();
    }, 350);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link
        href={`/parts-finder?platform=${encodeURIComponent(platformId)}`}
        className="px-5 py-2.5 rounded bg-[#5ADCC8] hover:bg-[#49C5B2] text-[#000000] font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors"
      >
        Get parts for your {shortName} →
      </Link>
      <button
        type="button"
        onClick={() => triggerQuotePrefill("Urgent — Line Down / Emergency Dispatch", "quote-serial")}
        className="px-5 py-2.5 rounded bg-[#0A0A0A] hover:bg-[#1A1A1A] text-white border border-[#383838] font-bold text-xs sm:text-sm uppercase tracking-wider cursor-pointer"
      >
        Repair this machine
      </button>
      <button
        type="button"
        onClick={() => triggerQuotePrefill("Preventative Maintenance / Health Check", "quote-serial")}
        className="px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-[#5ADCC8] hover:underline cursor-pointer"
      >
        Book a health check
      </button>
    </div>
  );
}
