import Link from "next/link";
import LegalPage, { Contact } from "@/components/legal/legal-page";

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      summary={
        <>
          Thilak Reddy operates JNTUH Connect. You can check results without
          signing in. Only the upcoming web Assistant will require a Google
          account. See our <Link href="/terms">Terms of Service</Link>.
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
          heading: "Upcoming web Assistant",
          content: (
            <>
              <p>
                The <Link href="/assistant">Assistant</Link> is not public yet.
                These plans apply only to the web Assistant. You must be at
                least 18. Any signed-in user will be able to enter up to five
                roll numbers per question, including numbers belonging to others.
                Use only records you have permission to access.
              </p>
              <p>
                The browser will send questions to assistant.dhethi.com,
                hosted in India behind Cloudflare Tunnel. Read-only tools
                retrieve results, backlogs, credits, notifications and calendars.
                The OpenAI API receives the question, earlier messages in the
                current chat and tool results. These may include names, roll
                numbers, marks, SGPA, CGPA and backlogs. The current development
                version also sends the father’s name. We plan to remove
                that field from AI input before launch.
              </p>
              <p>
                We do not plan to sell Assistant data or use it for ads or
                model training. Under{" "}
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
          heading: "Planned sign-in and retention",
          content: (
            <>
              <p>
                Before your first question, Google OpenID Connect will request
                openid, email and profile. We plan to keep your Google account
                ID, email, name, account status, creation time and last login.
                We will not store a profile picture. Google data is for sign-in,
                usage limits and account management only, subject to the{" "}
                <a href="https://developers.google.com/terms/api-services-user-data-policy">
                  Google API Services User Data Policy
                </a>.
              </p>
              <p>
                A signed, necessary session cookie from assistant.dhethi.com
                will last about seven days with Secure, HttpOnly and SameSite=Lax
                settings. It is for authentication only. The current chat will
                stay in the tab’s session storage until logout or tab closure.
                There will be no saved conversation history to reopen.
              </p>
              <p>
                To monitor performance and abuse, we plan to keep usage records
                for six months. These include the question with roll numbers
                replaced by [ROLL], a keyed hash of your account ID in place
                of your name or email, tool names,
                outcome, response time, token counts, feedback and time.
                The identifier is pseudonymous. Other details you type may
                remain. Only downvoted answers or a small quality sample will
                be kept for review, for 30 days.
              </p>
              <p>
                We plan to delete accounts after two years of inactivity.
                To delete your account and associated usage log, email us from
                the sign-in address. You can also revoke access in your{" "}
                <a href="https://myaccount.google.com/permissions">Google settings</a>.
                Revocation alone does not delete records. Retention periods
                are subject to applicable legal requirements.
              </p>
            </>
          ),
        },
        {
          id: "processing",
          heading: "Hosting and security",
          content: (
            <p>
              The results service runs on AWS EC2 in Mumbai, India. Cloudflare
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
