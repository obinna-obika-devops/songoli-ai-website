import "server-only";
import { generateOllamaResponse } from "./ollama";
import { generateAzureResponse } from "./azure";

export async function generateAIResponse(
  question: string,
  history: { role: "user" | "assistant"; content: string }[] = []
): Promise<string> {
  const provider = process.env.AI_PROVIDER || "ollama";

  switch (provider) {
    case "ollama":
      return generateOllamaResponse(question, history);

    case "azure":
      return generateAzureResponse(question);

    case "aws":
      throw new Error("AWS Bedrock is not configured yet");

    case "gcp":
      throw new Error("Google Vertex AI is not configured yet");

    default:
      throw new Error("Unsupported AI provider");
  }
}