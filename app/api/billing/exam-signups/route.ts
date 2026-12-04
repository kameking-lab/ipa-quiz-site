import { json } from "@/lib/billing/runtime";
import { monthlyConfig } from "@/lib/billing/subscription/config";
import { examSignupState } from "@/lib/billing/subscription/exam-signups";

export async function GET() {
  try {
    const config = monthlyConfig();
    return json({ open: config.enabled && await examSignupState(config) === "open" });
  } catch {
    return json({ open: false });
  }
}
