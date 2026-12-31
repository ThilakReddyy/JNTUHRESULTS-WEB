import Link from "next/link";
import LegalPage, { Contact, supportEmail } from "@/components/legal/legal-page";

export const metadata = {
  title: "Delete your JNTUH Connect Assistant account",
  description: "Request deletion of your JNTUH Connect Assistant account, chats and feedback on Android and the web.",
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccount() {
  const subject = encodeURIComponent("Delete my JNTUH Connect Assistant account");
  const body = encodeURIComponent("Please delete my Assistant account and associated data for this email address.");
  return (
    <LegalPage
      title="Delete your Assistant account"
      summary={
        <>
          This request covers JNTUH Connect Assistant on Android and the web.
          You can request deletion without installing the app or signing in here.
        </>
      }
      sections={[
        {
          id: "request",
          heading: "Request deletion by email",
          content: (
            <>
              <p>Use the email address you signed in with. Review and send the draft to start your request.</p>
              <p>
                <a className="inline-flex border border-current px-4 py-3" href={`mailto:${supportEmail}?subject=${subject}&body=${body}`}>
                  Draft deletion request
                </a>
              </p>
              <p>
                If the link does not open, email <Contact /> with the subject
                “Delete my JNTUH Connect Assistant account”. Do not include
                passwords, verification codes, roll numbers or marksheets.
              </p>
              <p>
                We verify ownership before deleting anything. If you have lost
                access to your sign-in address, contact us for help verifying
                the account. We’ll reply when we have processed the request.
              </p>
            </>
          ),
        },
        {
          id: "scope",
          heading: "What we delete and what stays",
          content: (
            <>
              <p>
                We delete your Assistant profile, sign-in identifiers, conversations,
                answers, usage records linked to those conversations, feedback and
                reports from our Assistant database. We request deletion of linked
                data held by our processors where applicable.
              </p>
              <p>
                Server logs rotate after 14 days. OpenAI abuse monitoring logs may
                remain for up to 30 days by default. Legal or safety obligations may
                require longer retention. Sign out on shared devices to clear the
                local chat. Signing in again after deletion creates a new profile.
              </p>
              <p>
                This does not delete your Google account, official university records,
                independent result lookups, uploads or alert subscriptions. To request
                removal of other data held by JNTUH Connect, see the{" "}
                <Link href="/privacy#rights">privacy policy</Link>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
