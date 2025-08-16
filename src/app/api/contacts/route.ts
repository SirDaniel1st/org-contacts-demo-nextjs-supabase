// src/app/api/contacts/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabaseServer";

type Contact = {
  full_name?: string | null;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
};

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  try {
    const body = await req.json();
    const contacts: Contact[] = Array.isArray(body) ? body : body?.contacts;
    if (!Array.isArray(contacts) || contacts.length === 0) {
      return NextResponse.json({ error: "No contacts provided" }, { status: 400 });
    }

    // find the user's org
    const { data: profile, error: perr } = await supabase
      .from("profiles")
      .select("org_id")
      .eq("user_id", user.id)
      .single();
    if (perr || !profile) return NextResponse.json({ error: "Profile missing org" }, { status: 400 });

    const cleaned = contacts.map(c => ({
      org_id: profile.org_id,
      full_name: c.full_name?.trim() || null,
      email: c.email?.trim().toLowerCase() || null,
      phone: c.phone?.trim() || null,
      company: c.company?.trim() || null,
    }));

    // optional limit to avoid giant payloads
    if (cleaned.length > 5000) {
      return NextResponse.json({ error: "Too many rows in one upload" }, { status: 413 });
    }

    const { data, error } = await supabase
      .from("contacts")
      .insert(cleaned)
      .select();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ inserted: data?.length ?? 0, data });
  } catch (e: any) {
    return NextResponse.json({ error: e.message ?? "Unexpected error" }, { status: 500 });
  }
}