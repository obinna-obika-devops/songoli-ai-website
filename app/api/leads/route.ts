import { NextResponse } from "next/server";
import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";



export async function POST(request: Request) {
  try {
    const { name, email, company, phone, service, message } =
      await request.json();

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { error: "A valid name and email are required." },
        { status: 400 }
      );
    }

    const lead = {
      id: randomUUID(),
      name: name.trim(),
      email: email.trim(),
      company: typeof company === "string" ? company : "",
      phone: typeof phone === "string" ? phone : "",
      service: typeof service === "string" ? service : "",
      message: typeof message === "string" ? message : "",
      status: "new",
      createdAt: new Date().toISOString(),
    };

    const directory = path.join(process.cwd(), "data");
    const filePath = path.join(directory, "leads.jsonl");

    await mkdir(directory, { recursive: true });

    await appendFile(
      filePath,
      JSON.stringify(lead) + "\n",
      "utf8"
    );

    return NextResponse.json(
      {
        success: true,
        message: "Consultation request received successfully.",
        leadId: lead.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Lead collection error:", error);

    return NextResponse.json(
      { error: "Unable to submit consultation request." },
      { status: 500 }
    );
  }
}