import { NextResponse } from "next/server";
import { generateAIResponse } from "../../../lib/ai/provider";

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const reply = await generateAIResponse(message);

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Songoli AI error:", error);

    return NextResponse.json(
      {
        error: "Our AI assistant is temporarily unavailable.",
      },
      { status: 500 }
    );
  }
}