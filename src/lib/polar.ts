const POLAR_API = "https://api.polar.sh/v1/checkouts/";

export type CheckoutResult =
  | { ok: true; url: string }
  | { ok: false; status: number; message: string };

export function isCheckoutConfigured(): boolean {
  return Boolean(
    process.env.POLAR_ACCESS_TOKEN && process.env.POLAR_PRODUCT_ID
  );
}

export async function createCheckoutUrl(
  origin: string
): Promise<CheckoutResult> {
  const token = process.env.POLAR_ACCESS_TOKEN;
  const productId = process.env.POLAR_PRODUCT_ID;

  if (!token || !productId) {
    return { ok: false, status: 503, message: "Payments are not configured." };
  }

  let res: Response;
  try {
    res = await fetch(POLAR_API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        products: [productId],
        success_url: `${origin}/?support=thanks`,
      }),
      cache: "no-store",
    });
  } catch {
    return {
      ok: false,
      status: 502,
      message: "Could not reach the payment provider.",
    };
  }

  if (!res.ok) {
    return {
      ok: false,
      status: 502,
      message: "Payment provider rejected the checkout request.",
    };
  }

  const data = (await res.json()) as { url?: string };
  if (!data.url) {
    return {
      ok: false,
      status: 502,
      message: "Payment provider returned no checkout URL.",
    };
  }

  return { ok: true, url: data.url };
}
