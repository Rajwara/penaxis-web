"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { mountChatbot, type ChatbotData } from "./widget";

// Site-wide chatbot ("Pixel"): launcher bottom-right, a mascot that wanders
// along the bottom of the page while the chat is closed. Data is prepared on
// the server (components/chatbot/data.ts) and passed in from the layout.
export default function Chatbot({ data }: { data: ChatbotData }) {
  const ref = useRef<HTMLDivElement>(null);
  const api = useRef<ReturnType<typeof mountChatbot> | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!ref.current) return;
    api.current = mountChatbot(ref.current, data);
    return () => api.current?.destroy();
    // mount once; data is static per build
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    api.current?.refresh();
  }, [pathname]);

  return <div ref={ref} className="pxc-root" />;
}
