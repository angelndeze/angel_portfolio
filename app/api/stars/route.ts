import { NextResponse } from "next/server";
import { getProfileStars, incrementProfileStars } from "@/lib/db/stars";

export async function GET() {
  const stars = await getProfileStars();
  return NextResponse.json({ stars });
}

export async function POST() {
  try {
    const stars = await incrementProfileStars();
    return NextResponse.json({ stars });
  } catch {
    return NextResponse.json(
      { error: "Unable to update star count" },
      { status: 500 }
    );
  }
}
