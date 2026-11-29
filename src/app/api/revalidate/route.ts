import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

type WebhookPayload = { _type?: string };

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return new Response("Not configured", { status: 500 });

  const { isValidSignature } = await parseBody<WebhookPayload>(request, secret);
  if (!isValidSignature) return new Response("Invalid signature", { status: 401 });

  revalidateTag("sanity", "max");
  return Response.json({ revalidated: true });
}
