import { billingFailure, sameOrigin } from "@/lib/billing/runtime";
import { BillingError } from "@/lib/billing/domain";
import { monthlyConfig } from "@/lib/billing/subscription/config";
import { setExamSignupState } from "@/lib/billing/subscription/exam-signups";

// Keep the form POST in the dashboard's /admin/ Basic Auth protection space.
export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const config = monthlyConfig();
    const state = (await request.formData()).get("state");
    if (state !== "open" && state !== "paused") throw new BillingError("invalid_request", 400);
    await setExamSignupState(config, state);
    return Response.redirect(new URL("/admin/billing-signups", config.origin), 303);
  } catch (error) {
    return billingFailure(error);
  }
}
