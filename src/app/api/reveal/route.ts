export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { redis } from "@/lib/redis";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (body.secret !== process.env.REVEAL_SECRET) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const now = Date.now();
    const start = new Date(process.env.REVEAL_WINDOW_START!).getTime();
    const end   = new Date(process.env.REVEAL_WINDOW_END!).getTime();

    if (now < start || now > end) {
      return NextResponse.json(
        { error: "Outside the reveal window. Try again at the right time." },
        { status: 403 }
      );
    }

    // SET NX = only sets if key does not already exist
    // This is the one-time lock — once set, no one can reset it
    const didSet = await redis.set("revealed", "true", { nx: true, ex: 86400 });

    if (!didSet) {
      return NextResponse.json(
        { error: "Already revealed! The moment has happened." },
        { status: 409 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}