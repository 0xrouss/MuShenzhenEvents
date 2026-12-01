"use client";

import { Check, Copy } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "../language-provider";
import styles from "./visit.module.css";

const labels = {
  en: { copy: "Copy address", copied: "Copied", failed: "Couldn’t copy" },
  zh: { copy: "复制地址", copied: "已复制", failed: "复制失败" },
};

export function CopyAddress({ address }: { address: string }) {
  const { language } = useLanguage();
  const text = labels[language];
  const id = useId();
  const addressRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [status, setStatus] = useState<"copied" | "failed" | null>(null);

  const copy = useCallback(async () => {
    clearTimeout(timer.current);
    setStatus(null);
    try {
      await navigator.clipboard.writeText(address);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    timer.current = setTimeout(() => setStatus(null), 2400);
  }, [address]);

  useEffect(() => {
    const target = addressRef.current;
    const runCopy = () => { void copy(); };
    target?.addEventListener("command", runCopy);
    return () => {
      target?.removeEventListener("command", runCopy);
      clearTimeout(timer.current);
    };
  }, [copy]);

  return (
    <div className={styles.copyAddress}>
      <span ref={addressRef} id={id} lang="zh-CN">{address}</span>
      <div className={styles.copyActions}>
        <button
          type="button"
          {...{ command: "--copy", commandfor: id }}
          onClick={(event) => {
            if (!("commandForElement" in event.currentTarget)) void copy();
          }}
        >
          {status === "copied" ? <Check aria-hidden="true" size={15} /> : <Copy aria-hidden="true" size={15} />}
          {text.copy}
        </button>
        <span className={styles.copyStatus} role="status">{status ? text[status] : ""}</span>
      </div>
    </div>
  );
}
