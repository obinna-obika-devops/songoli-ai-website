import { NextResponse } from "next/server";
import { generateAIResponse } from "../../../lib/ai/provider";

export async function POST(request: Request) {
  try {
    const { message, history = [] } = await request.json();

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    if (
      !Array.isArray(history) ||
      !history.every(
        (item) =>
          item &&
          (item.role === "user" || item.role === "assistant") &&
          typeof item.content === "string"
      )
    ) {
      return NextResponse.json(
        { error: "Invalid conversation history" },
        { status: 400 }
      );
    }

    const reply = await generateAIResponse(
      message,
      history.slice(-20)
    );

    return NextResponse.json({ reply });

  } catch (error) {
    console.error("Songoli AI error:", error);

    return NextResponse.json(
      { error: "Our AI assistant is temporarily unavailable." },
      { status: 500 }
    );
  }
}