import { NextResponse } from "next/server";
import { gemininiCagir } from "@/lib/gemini";

export async function POST(req) {
  try {
    const { tarixce } = await req.json();

    if (!Array.isArray(tarixce) || tarixce.length === 0) {
      return NextResponse.json(
        { xeta: "Söhbət tarixçəsi boşdur." },
        { status: 400 }
      );
    }

    const netice = await gemininiCagir(tarixce);
    return NextResponse.json(netice);
  } catch (err) {
    console.error("Gemini xətası:", err);
    return NextResponse.json(
      {
        xeta:
          "AI ilə əlaqədə problem yarandı. Zəhmət olmasa bir az sonra yenidən cəhd et.",
        detal: String(err?.message || err),
      },
      { status: 500 }
    );
  }
}
