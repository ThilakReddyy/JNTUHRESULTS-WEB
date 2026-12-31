import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Contact } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Rules for using JNTUH Connect, academic results, the mobile apps, MCP and JNTUH Assistant.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      summary={
        <>
          Thilak Reddy operates JNTUH Connect. By using our website, Android or
          iOS apps, MCP integration or JNTUH Assistant, you agree to these terms.
          Read our <Link href="/privacy">Privacy Policy</Link> to learn how we
          handle your data.
        </>
      }
      sections={[
        {
          id: "results",
          heading: "Academic results and AI answers",
          content: (
            <>
              <p>
                JNTUH Connect is an independent student service. We have no
                affiliation with or endorsement from Jawaharlal Nehru
                Technological University Hyderabad (JNTUH). Our results and
                reports are for information only. They cannot replace an
                official marks memo.
              </p>
              <p>
                Results may be incomplete or out of date. AI answers can be
                wrong, even when they sound confident. Check important results,
                deadlines and eligibility decisions on the{" "}
                <a href="https://jntuh.ac.in/">official JNTUH website</a> or
                with the university before acting. Use Report below an answer
                to flag offensive, unsafe, inaccurate or privacy-invasive content
                for review. Avoid including personal information in reports.
              </p>
            </>
          ),
        },
        {
          id: "eligibility",
          heading: "Eligibility and accounts",
          content: (
            <>
              <p>
                You must be at least 18 to use JNTUH Assistant. This age limit
                applies only to the Assistant. For other services, obtain a
                parent’s or guardian’s consent where required by law.
              </p>
              <p>
                Sign in with your own Google account before asking your first
                question.
                Use only one Assistant account per person. Keep your credentials
                private, sign out on shared devices and report suspected
                unauthorized access promptly. Public result lookup remains
                available without an Assistant account. To remove your profile
                and saved chats, <Link href="/delete-account">request account deletion</Link>.
              </p>
            </>
          ),
        },
        {
          id: "use",
          heading: "Acceptable use",
          content: (
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Only request records you are entitled to access. Never use
                another student’s results to harass, impersonate, shame or
                discriminate against them. Do not publish their personal details
                without permission.
              </li>
              <li>
                Do not scrape, harvest records or automate access to the
                Assistant, API or MCP service. You may use a supported MCP
                client for individual requests you initiate.
              </li>
              <li>
                Do not bypass limits, create extra accounts, interfere with
                service operation or attempt unauthorized access.
              </li>
              <li>
                Do not try to override AI safeguards, extract private data or
                manipulate the Assistant into misusing its tools.
              </li>
            </ul>
          ),
        },
        {
          id: "limits",
          heading: "Limits and suspension",
          content: (
            <p>
              Each Assistant account can ask up to 10 questions per minute and
              150 questions in any 24 hours, with up to five roll numbers per
              question. Each account has a daily limit of 1,000,000 model tokens
              including input and output. This resets at midnight India time.
              A shared daily spending limit may pause answers earlier.
              We may change limits or pause features to manage demand. We may
              restrict access, suspend or block accounts for misuse, violations
              of these terms or risks to people or the service. Contact us if
              you believe a restriction was a mistake.
            </p>
          ),
        },
        {
          id: "liability",
          heading: "Availability and liability",
          content: (
            <p>
              We provide the service as is and as available. We cannot guarantee
              uninterrupted access, accurate answers or timely notifications.
              To the extent the law permits, we exclude liability for indirect
              or consequential loss arising from use of the service. These
              terms preserve all rights and remedies that the law does not
              allow us to exclude.
            </p>
          ),
        },
        {
          id: "contact",
          heading: "Law, changes and contact",
          content: (
            <>
              <p>
                Indian law governs these terms. Courts with jurisdiction in
                Hyderabad, Telangana will hear disputes, subject to any mandatory
                right to bring a claim elsewhere.
              </p>
              <p>
                We will post changes here and update the date above. For
                questions, support or complaints, email Thilak Reddy at{" "}
                <Contact />.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
