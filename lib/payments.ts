export interface DonationPayload {
  cause: string;
  amount: number;
  name: string;
  phone: string;
  email: string;
}

export interface DonationResult {
  status: "stub_success";
  referenceId: string;
  message: string;
}

/**
 * Single payment gateway entry point for /donate.
 * TODO: Replace stub with the live payment provider checkout (e.g., Razorpay / Cashfree)
 * verified on https://inamigosfoundation.org.in/donate and trigger 80G receipt generation.
 */
export async function initiateDonationPayment(
  payload: DonationPayload
): Promise<DonationResult> {
  await new Promise((resolve) => setTimeout(resolve, 450));

  return {
    status: "stub_success",
    referenceId: `STUB-${Date.now()}`,
    message: `Donation request prepared for ₹${payload.amount.toLocaleString("en-IN")} (${payload.cause}). Payment gateway integration pending.`,
  };
}
