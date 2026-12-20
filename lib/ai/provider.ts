import "server-only";
import { generateOllamaResponse } from "./ollama";

export async function generateAIResponse(
  question: string
): Promise<string> {
  const provider = process.env.AI_PROVIDER || "ollama";

  switch (provider) {
    case "ollama":
      return generateOllamaResponse(question);

    case "azure":
      throw new Error("Azure AI is not configured yet");

    case "aws":
      throw new Error("AWS Bedrock is not configured yet");

    case "gcp":
      throw new Error("Google Vertex AI is not configured yet");

    default:
      throw new Error("Unsupported AI provider");
  }
}