"use client";
import Link from "next/link";
import Image from "next/image";
import { AiOutlineGithub } from "react-icons/ai";
import {
  MdNotificationsActive,
  MdOutlineNotificationsActive,
} from "react-icons/md";
import { HiOutlineBars3BottomLeft } from "react-icons/hi2";
import { ModeToggle } from "../ui/toggle";
import { useSidebarContext } from "@/customhooks/sidebarhook";
import { useNavBarContext } from "@/customhooks/navbarhook";
import { usePathname } from "next/navigation";
import { PenSquare } from "lucide-react";
import { useStartNewChat } from "@/lib/assistant-new-chat";

const Navbar = () => {
  const path = usePathname();

  const { toggleSidebar } = useSidebarContext();
  const { navbar } = useNavBarContext();
  const startNewChat = useStartNewChat();
  return (
    <nav
      className={`fixed inset-y-0 z-50 grid h-16 w-full grid-cols-3 border-b border-border bg-background/95 p-4 px-4 backdrop-blur-sm lg:grid-cols-2 lg:px-8 ${
        navbar ? "block" : "hidden"
      }`}
    >
      <div className="justify-start flex items-center lg:hidden cursor-pointer">
        <button
          onClick={toggleSidebar}
          className="curso-pointer"
          aria-label="sidebarhook"
          role="button"
        >
          <HiOutlineBars3BottomLeft size={26} />
        </button>
      </div>
      <Link
        className="flex justify-center lg:justify-start items-center cursor-pointer"
        href="/"
      >
        <div className="md:hidden">
          <span className="dark:hidden">
            <Image
              src="/jntuhresults.png"
              alt="jntuhresults_logo"
              width={65}
              height={40}
              priority={false}
            />
          </span>
          <span className="hidden dark:block">
            <Image
              src="/jntuhresults_black.png"
              alt="jntuhresults_logo"
              width={65}
              height={40}
              priority={false}
            />
          </span>
        </div>
        <div className="hidden md:block">
          <span className="dark:hidden">
            <Image
              src="/jntuhresults_md.png"
              alt="jntuhresults_logo"
              width={130}
              height={80}
              priority={false}
            />
          </span>
          <span className="hidden dark:block">
            <Image
              src="/jntuhresults_md_black.png"
              alt="jntuhresults_logo"
              width={130}
              height={80}
              priority={false}
            />
          </span>
        </div>
      </Link>
      <div className="flex justify-end items-center">
        <span className="flex gap-3 items-center">
          <span className="hidden items-center md:flex">
            <ModeToggle />
          </span>
          {path === "/assistant" ? (
            // On the assistant page the bell slides up and out once a chat has
            // started, and New chat slides up from below in its place.
            <span className="relative h-6 w-6 overflow-hidden">
              <Link
                href="/notifications"
                aria-label="notifications link"
                tabIndex={startNewChat ? -1 : undefined}
                aria-hidden={startNewChat ? true : undefined}
                className={`absolute inset-0 flex items-center justify-center transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none ${
                  startNewChat
                    ? "pointer-events-none -translate-y-full opacity-0"
                    : "translate-y-0 opacity-100"
                }`}
              >
                <MdNotificationsActive size={24} />
              </Link>
              <button
                type="button"
                onClick={() => startNewChat?.()}
                aria-label="New chat"
                title="New chat"
                tabIndex={startNewChat ? undefined : -1}
                aria-hidden={startNewChat ? undefined : true}
                className={`absolute inset-0 flex items-center justify-center transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none ${
                  startNewChat
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-full opacity-0"
                }`}
              >
                <PenSquare width={20} height={20} aria-hidden="true" />
              </button>
            </span>
          ) : path === "/notifications" ? (
            <Link href="/" aria-label="home link">
              <MdOutlineNotificationsActive size={24} />
            </Link>
          ) : (
            <Link href="/notifications" aria-label="notifications link">
              <MdNotificationsActive size={24} />
            </Link>
          )}
        </span>
      </div>
    </nav>
  );
};

export default Navbar;
