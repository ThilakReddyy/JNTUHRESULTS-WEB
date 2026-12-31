"use client";

import Link from "next/link";
import { LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { clearSavedChats } from "@/customhooks/assistant-chat";
import { useAssistantSession } from "@/customhooks/assistant-session";

/**
 * The signed-in user's avatar with a menu holding their email and Sign out.
 * "sidebar" shows the name and email beside the avatar (hidden on the rail);
 * "card" is the same in a bordered card, for the small-screen menu;
 * "avatar" is the avatar alone. Renders nothing when signed out.
 */
export default function AccountMenu({
  variant,
}: {
  variant: "sidebar" | "card" | "avatar";
}) {
  const { session, signOut } = useAssistantSession();
  if (session.status !== "signed-in") return null;
  const { user } = session;
  const initial = (user.name || user.email).trim().charAt(0).toUpperCase();

  async function handleSignOut() {
    clearSavedChats();
    await signOut();
    // An answer may have been saved again while signing out.
    clearSavedChats();
  }

  const avatar = (
    <span
      aria-hidden="true"
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground"
    >
      {initial}
    </span>
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account: ${user.name || user.email}`}
        title={user.email}
        className={
          variant === "sidebar"
            ? "sidebar-item flex w-full items-center gap-3 border border-transparent px-3 py-2 text-left transition-colors hover:border-border hover:bg-muted"
            : variant === "card"
              ? "flex w-full min-w-0 items-center gap-3 border border-border px-3 py-2.5 text-left transition-colors hover:bg-muted"
              : "rounded-full hover:opacity-90"
        }
      >
        {variant === "card" ? (
          <>
            {avatar}
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">
                {user.name}
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                {user.email}
              </span>
            </span>
          </>
        ) : variant === "sidebar" ? (
          <>
            <span className="sidebar-icon">{avatar}</span>
            <span className="sidebar-label min-w-0">
              <span className="block truncate text-sm font-medium">
                {user.name}
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                {user.email}
              </span>
            </span>
          </>
        ) : (
          avatar
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side={variant === "avatar" ? "bottom" : "top"}
        align={variant === "avatar" ? "end" : "start"}
        className="w-60"
      >
        <DropdownMenuLabel className="font-normal">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/privacy">Privacy policy</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/delete-account">Delete Assistant account</Link>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={handleSignOut} className="gap-2">
          <LogOut aria-hidden="true" className="h-4 w-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
