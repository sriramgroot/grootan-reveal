export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { redis } from "@/lib/redis";

export async function GET() {
  const val = await redis.get("revealed");

  console.log("Redis raw value:", val);
  console.log("Redis value type:", typeof val);

  const isRevealed = val === "true" || val === true || val === 1 || val === "1";
  return NextResponse.json(
    { revealed: isRevealed },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        "Pragma": "no-cache",
      },
    }
  );
}