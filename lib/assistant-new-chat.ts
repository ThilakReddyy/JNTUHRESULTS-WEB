import { useSyncExternalStore } from "react";

// Lets the site navbar start a new assistant chat. The navbar sits outside the
// chat, so the chat registers how to start over here while it has messages.

type StartNewChat = () => void;

let current: StartNewChat | null = null;
const listeners = new Set<() => void>();

export function setStartNewChat(start: StartNewChat | null) {
  current = start;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** How to start a new chat, or null when there is no chat to leave. */
export function useStartNewChat(): StartNewChat | null {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
}
