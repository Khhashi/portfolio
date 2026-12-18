"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { useEffect, useRef, useState } from "react";
import { copyText } from "@/lib/clipboard";

type Status = "idle" | "copied" | "failed";

/** Kopierer e-postadressen; e-postlenken ved siden av åpner brukerens e-postprogram. */
export function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const { t } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");
  const addressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2200);
    return () => clearTimeout(timer);
  }, [status]);

  async function onClick() {
    const ok = await copyText(email);
    if (!ok && addressRef.current) {
      const range = document.createRange();
      range.selectNodeContents(addressRef.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    setStatus(ok ? "copied" : "failed");
  }

  return (
    <>
      <button type="button" className={"btn btn-outline copy-email " + className} onClick={onClick} aria-label={`${t("Kopier e-postadressen")} ${email}`}>
        <span ref={addressRef} aria-hidden="true">{status === "copied" ? t("E-post kopiert") : t("Kopier e-post")}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {status === "copied" ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <>
            <rect x="9" y="9" width="11" height="11" rx="2.5" />
            <path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" />
          </>}
        </svg>
      </button>
      <p className={`toast${status === "idle" ? "" : " on"}`} role="status" aria-live="polite">
        {status === "copied" && t("E-postadressen er kopiert")}
        {status === "failed" && t("Adressen er merket. Trykk Ctrl+C eller ⌘+C")}
      </p>
    </>
  );
}
