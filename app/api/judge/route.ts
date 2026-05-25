import { NextRequest, NextResponse } from "next/server";
import { runTestCases } from "@/lib/judge/runner";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.code || typeof body.code !== "string") {
      return NextResponse.json(
        { error: "Missing or invalid 'code' field" },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.testCases) || body.testCases.length === 0) {
      return NextResponse.json(
        { error: "Missing or empty 'testCases' array" },
        { status: 400 }
      );
    }

    const result = runTestCases(body.code, body.testCases);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
