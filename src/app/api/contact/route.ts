import { NextResponse } from "next/server";
import { validateContact, type ContactResponse } from "@/lib/contact";

/**
 * POST /api/contact
 * The browser already validated the data, but anyone can call this route
 * directly, so it validates again with the same rules (lib/contact.ts).
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json<ContactResponse>(
      { ok: false, error: "The request body must be valid JSON." },
      { status: 400 },
    );
  }

  const result = validateContact(body);
  if (!result.ok) {
    return NextResponse.json<ContactResponse>(
      { ok: false, error: "Please fix the highlighted fields.", errors: result.errors },
      { status: 400 },
    );
  }

  // A real email or CRM call would go here, e.g. await sendEmail(result.data).
  return NextResponse.json<ContactResponse>({ ok: true });
}
