"use client";

import { useSyncExternalStore } from "react";
import { english } from "@/content/translations";

export type Language = "no" | "en";
const key = "portfolio-language";
const eventName = "portfolio-language-change";
let fallbackLanguage: Language = "no";

function getLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(key);
    return saved === "en" ? "en" : saved === "no" ? "no" : fallbackLanguage;
  } catch {
    return fallbackLanguage;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(eventName, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(eventName, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getServerLanguage(): Language {
  return "no";
}

export function setLanguage(language: Language) {
  fallbackLanguage = language;
  try {
    window.localStorage.setItem(key, language);
  } catch {
    // The user can still switch languages when browser storage is blocked.
  }
  window.dispatchEvent(new Event(eventName));
}

export function useLanguage() {
  const language = useSyncExternalStore(subscribe, getLanguage, getServerLanguage);
  const t = (text: string) => language === "en" ? english[text] ?? text : text;
  return { language, t, setLanguage };
}
