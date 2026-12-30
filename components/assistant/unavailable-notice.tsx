import Link from "next/link";

/** Shown while JNTUH Assistant is switched off on the server. */
export default function UnavailableNotice() {
  return (
    <div
      role="status"
      className="border border-amber-700/40 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-400/40 dark:bg-amber-950/40 dark:text-amber-200"
    >
      <p className="font-semibold">
        JNTUH Assistant is not available right now.
      </p>
      <p className="mt-1">
        Please check back later. You can still{" "}
        <Link href="/academicresult" className="underline underline-offset-2">
          look up your results
        </Link>{" "}
        on JNTUH Connect.
      </p>
    </div>
  );
}
