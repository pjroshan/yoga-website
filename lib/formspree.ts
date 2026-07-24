export type FormspreeResult =
  | { ok: true }
  | { ok: false; error: string };

export async function submitToFormspree(
  endpoint: string | undefined,
  payload: Record<string, string>
): Promise<FormspreeResult> {
  if (!endpoint || endpoint.includes("YOUR_FORM_ID")) {
    // Demo mode: simulate success when Formspree IDs are not configured
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { ok: true };
  }

  try {
    const response = await fetch(`https://formspree.io/f/${endpoint}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      return {
        ok: false,
        error: data?.error || "Something went wrong. Please try again.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Unable to submit right now. Please check your connection.",
    };
  }
}

export const formspreeIds = {
  contact: process.env.NEXT_PUBLIC_FORMSPREE_CONTACT,
  booking: process.env.NEXT_PUBLIC_FORMSPREE_BOOKING,
  newsletter: process.env.NEXT_PUBLIC_FORMSPREE_NEWSLETTER,
};
