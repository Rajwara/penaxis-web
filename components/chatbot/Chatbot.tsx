"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { mountChatbot, type ChatbotData } from "./widget";
import { useT } from "@/components/i18n/LocaleProvider";

// Site-wide chatbot ("Paxi"): launcher bottom-right, a mascot that wanders
// along the bottom of the page while the chat is closed. Data is prepared on
// the server (components/chatbot/data.ts) and passed in from the layout.
// On the Arabic site data.lang is "ar" and the widget's own text is
// translated with the page dictionary (lib/i18n/ar/chatbot.ts) via useT().
export default function Chatbot({ data }: { data: ChatbotData }) {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const api = useRef<ReturnType<typeof mountChatbot> | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!ref.current) return;
    api.current = mountChatbot(ref.current, data, t);
    return () => api.current?.destroy();
    // mount once; data is static per build
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    api.current?.refresh();
  }, [pathname]);

  return <div ref={ref} className="pxc-root" />;
}
