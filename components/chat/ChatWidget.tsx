"use client";

import { MessageCircle } from "lucide-react";

export function ChatWidget() {
  return (
    <button
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-dark transition-colors group"
      aria-label="Chat — coming soon"
      title="AI Chat — Coming Soon"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="absolute -top-12 right-0 bg-charcoal text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        AI Chat — Coming Soon
      </span>
    </button>
  );
}
