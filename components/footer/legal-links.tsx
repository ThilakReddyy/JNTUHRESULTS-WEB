import Link from "next/link";

export default function LegalLinks() {
  return (
    <nav
      aria-label="Legal"
      className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground"
    >
      <Link href="/privacy" className="hover:text-foreground hover:underline">
        Privacy Policy
      </Link>
      <Link href="/terms" className="hover:text-foreground hover:underline">
        Terms of Service
      </Link>
    </nav>
  );
}
