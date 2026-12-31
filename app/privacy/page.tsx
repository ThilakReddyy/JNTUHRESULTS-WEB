import Link from "next/link";
import LegalPage, { Contact } from "@/components/legal/legal-page";

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      summary={
        <>
          Thilak Reddy operates JNTUH Connect. You can check results without
          signing in. Only the web Assistant requires a Google account. See our <Link href="/terms">Terms of Service</Link>.
        </>
      }
      sections={[
        {
          id: "results",
          heading: "Results and student records",
          content: (
            <>
              <p>
                We look up hall ticket numbers using public JNTUH results.
                Our results database can keep the student’s name, father’s
                name, college, roll number, subjects, grades and marks to
                provide reports and updates. Where proof uploads are enabled,
                we store the submitted file, its details and roll number on
                Amazon S3 to review grace marks requests.
              </p>
              <p>
                Others can look up a student even if that student has never
                used JNTUH Connect. Contact us to request correction or removal
                of our copy. Only the university can change its records.
                When you use MCP, your chosen client can receive the results
                and handle them under its own privacy policy.
              </p>
            </>
          ),
        },
        {
          id: "web",
          heading: "Website and notifications",
          content: (
            <>
              <p>
                Your browser may keep results and preferences until you clear
                site data. Result URLs may include roll numbers in browser
                history. Avoid sharing these links. For web alerts we can
                associate a browser identifier and push subscription with
                a roll number. Disable alerts in your browser and email us
                to remove stored subscriptions.
              </p>
              <p>
                The website includes Google Analytics for usage measurement
                and Google AdSense for ads. Google may process cookies, page
                URLs, IP addresses, device details and activity. Manage
                cookies in your browser.
              </p>
            </>
          ),
        },
        {
          id: "mobile",
          heading: "Android and iOS apps",
          content: (
            <>
              <p>
                Assistant sign-in and chat logs do not apply to the mobile
                apps. Where enabled, result alerts associate a device ID,
                selected roll numbers and a push token with Firebase Cloud
                Messaging on Android or Apple Push Notification service on iOS.
                Manage alerts in your device settings.
              </p>
              <p>
                Android builds with Firebase Analytics measure screen views.
                Where enabled, Google AdMob shows native ads and may process
                device identifiers, interactions and diagnostics. Google’s
                consent tool checks whether ads can be requested. When offered,
                use Profile → About → Ad privacy choices. See the separate{" "}
                <a href="https://github.com/ThilakReddyy/jntuhconnect-ios/blob/main/PRIVACY.md">
                  iOS Privacy Policy
                </a>{" "}
                for device storage, notification settings and deletion.
              </p>
            </>
          ),
        },
        {
          id: "assistant",
          heading: "JNTUH Assistant",
          content: (
            <>
              <p>
                These details apply only to the web{" "}
                <Link href="/assistant">Assistant</Link>. You must be at least
                18 to use it. Any signed-in user can enter up to five roll
                numbers per question, including numbers belonging to others.
                Use only records you have permission to access.
              </p>
              <p>
                Your browser sends questions to jntuhconnect-assistant.dhethi.com,
                which runs on our own server in India behind Cloudflare Tunnel.
                Read-only tools retrieve results, backlogs, credits, grace marks
                eligibility, class ranks, notifications and calendars. The OpenAI
                API receives your question, earlier messages in the current chat
                and tool results. These may include names, roll numbers, marks,
                SGPA, CGPA and backlogs. We remove the father’s name from tool
                results before they reach the AI model.
              </p>
              <p>
                We do not sell Assistant data or use it for ads or model
                training. Under{" "}
                <a href="https://developers.openai.com/api/docs/guides/your-data">
                  OpenAI’s API data controls
                </a>, training is off by default unless the customer opts in.
                Abuse monitoring logs can include questions and replies for up
                to 30 days by default, longer where legally required or reasonably
                necessary to prevent harm.
              </p>
            </>
          ),
        },
        {
          id: "account",
          heading: "Sign-in, chats and retention",
          content: (
            <>
              <p>
                Before your first question, Google OpenID Connect requests
                openid, email and profile. We keep your Google account ID, email,
                name, account status, creation time and last login. We do not
                store a profile picture. Google data is used for sign-in, usage
                limits and account management only, subject to the{" "}
                <a href="https://developers.google.com/terms/api-services-user-data-policy">
                  Google API Services User Data Policy
                </a>.
              </p>
              <p>
                A signed, necessary session cookie from
                jntuhconnect-assistant.dhethi.com lasts about seven days with
                Secure, HttpOnly and SameSite=Lax settings. It is for
                authentication only. The current chat also stays in the tab’s
                session storage until you start a new chat, log out or close the
                tab.
              </p>
              <p>
                Our server saves each chat linked to your account: your questions
                and the answers in full, including any roll numbers you entered,
                whether an answer was stopped or failed, any like or dislike with
                its reason, token counts, cost and time. We use these records to
                apply usage limits, fix wrong answers and prevent abuse.
              </p>
              <p>
                To monitor answer quality we send traces to Langfuse, a hosted
                monitoring service. Before they leave our server, roll numbers,
                email addresses and phone numbers are replaced with placeholders,
                and your account is replaced by a pseudonymous code. Student names
                in results are kept. Server logs are deleted after 14 days.
              </p>
              <p>
                We keep your account and saved chats until you ask us to delete
                them. To delete them, email us from the address you signed in
                with. You can also revoke access in your{" "}
                <a href="https://myaccount.google.com/permissions">Google settings</a>.
                Revocation alone does not delete records. Retention is subject
                to applicable legal requirements.
              </p>
            </>
          ),
        },
        {
          id: "processing",
          heading: "Hosting and security",
          content: (
            <p>
              The results service runs on AWS EC2 in Mumbai, India. The
              Assistant runs on our own server in India. Cloudflare
              handles traffic and may process IP addresses and request details.
              Providers may process data outside India. We use HTTPS to protect
              data in transit to our services. No system can guarantee complete
              security. Contact us about retention or removal of stored records,
              uploads, logs and subscriptions outside the Assistant.
            </p>
          ),
        },
        {
          id: "rights",
          heading: "Your choices and grievances",
          content: (
            <>
              <p>
                Email Thilak Reddy at <Contact /> for access, correction,
                erasure, withdrawal of consent or a grievance. We may ask you
                to verify your identity or authority. Avoid sending full
                academic records in your first email.
              </p>
              <p>
                India’s Digital Personal Data Protection Act, 2023 and Rules,
                2025 take effect in phases. The provisions on access, correction,
                erasure and grievance redress are scheduled for May 2027.
                You can contact us now. Statutory
                rights apply as the relevant provisions take effect. Where
                applicable, you may escalate an unresolved complaint to the
                Data Protection Board of India after using our grievance process.
              </p>
              <p>
                We will announce changes on this page and update the date above.
                We will request fresh consent where required.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
