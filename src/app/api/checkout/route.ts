import { NextResponse } from "next/server";
import { createCheckoutUrl, isCheckoutConfigured } from "@/lib/polar";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isCheckoutConfigured()) {
    return NextResponse.json(
      { error: "Payments are not configured." },
      { status: 503 }
    );
  }

  const origin = new URL(request.url).origin;
  const result = await createCheckoutUrl(origin);

  if (!result.ok) {
    return NextResponse.json(
      { error: result.message },
      { status: result.status }
    );
  }

  return NextResponse.redirect(result.url, 303);
}
