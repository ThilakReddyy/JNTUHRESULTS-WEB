import AssistantSession from "@/components/assistant/assistant-session";
import AccessGate from "@/components/assistant/accessgate";
import ComingSoon from "@/components/assistant/comingsoon";
import GateCard from "@/components/assistant/gate-card";

export default function Assistant() {
  const signInUrl = process.env.NEXT_PUBLIC_ASSISTANT_GOOGLE_AUTH_URL;
  const apiUrl = process.env.NEXT_PUBLIC_ASSISTANT_URL?.replace(/\/+$/, "");

  if (!signInUrl || !apiUrl) {
    return (
      <GateCard>
        <ComingSoon />
      </GateCard>
    );
  }
  // Signed-in students get the chat; everyone else sees the sign-in card.
  return (
    <AssistantSession>
      <AccessGate signInUrl={signInUrl} />
    </AssistantSession>
  );
}
