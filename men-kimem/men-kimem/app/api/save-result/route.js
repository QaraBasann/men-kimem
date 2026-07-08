import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req) {
  try {
    const { suhbet, netice } = await req.json();
    const auth = req.headers.get("authorization");

    if (!auth) {
      return NextResponse.json(
        { xeta: "Yadda saxlamaq üçün giriş etməlisən." },
        { status: 401 }
      );
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      { global: { headers: { Authorization: auth } } }
    );

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ xeta: "Sessiya etibarsızdır." }, { status: 401 });
    }

    const { data, error } = await supabase
      .from("neticeler")
      .insert({
        user_id: user.id,
        suhbet,
        netice,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ ugur: true, netice: data });
  } catch (err) {
    console.error("Saxlama xətası:", err);
    return NextResponse.json(
      { xeta: "Nəticə saxlanılmadı.", detal: String(err?.message || err) },
      { status: 500 }
    );
  }
}
