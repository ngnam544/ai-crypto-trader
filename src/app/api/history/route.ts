import { NextRequest } from "next/server";
import { getSupabase } from "@/lib/supabase-client";

export async function GET() {
  const supabase = getSupabase();
  if (!supabase) return Response.json([]);

  try {
    const { data, error } = await supabase
      .from("analyses")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) throw error;
    return Response.json(data || []);
  } catch {
    return Response.json([]);
  }
}

export async function POST(request: NextRequest) {
  const supabase = getSupabase();

  const body = await request.json();
  const { module, title, input, steps } = body;

  if (!module || !title || !steps) {
    return Response.json(
      { error: "module, title, and steps are required" },
      { status: 400 },
    );
  }

  if (!supabase) {
    // Return mock success when Supabase not configured
    return Response.json({
      id: crypto.randomUUID(),
      module,
      title,
      created_at: new Date().toISOString(),
    });
  }

  try {
    const { data, error } = await supabase
      .from("analyses")
      .insert({ module, title, input: input || {}, steps })
      .select()
      .single();

    if (error) throw error;
    return Response.json(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to save";
    return Response.json({ error: message }, { status: 500 });
  }
}
