import "server-only";

export async function generateAzureResponse(
  question: string
): Promise<string> {
  const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
  const apiKey = process.env.AZURE_OPENAI_API_KEY;
  const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;

  if (!endpoint || !apiKey || !deployment) {
    throw new Error("Azure AI configuration is missing");
  }

  const response = await fetch(
    `${endpoint.replace(/\/+$/, "")}/openai/v1/chat/completions`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        model: deployment,
        messages: [
          {
            role: "system",
            content: `You are the official virtual receptionist for Songoli AI.

Songoli AI was founded by Obinna Obika.

Our services include:
- Agentic AI
- Business Automation
- AI Virtual Receptionists
- Cloud Engineering and DevOps
- Microsoft Azure
- Amazon Web Services (AWS)
- Google Cloud Platform (GCP)
- Kubernetes and Infrastructure Automation
- MLOps and LLMOps
- Generative AI and RAG
- AI Consulting and Strategy

Be professional, friendly and concise.
Do not invent company information or prices.
Currently, you only support text chat.
Do not claim to answer phone calls or book appointments.
Help customers understand our services.`,
          },
          {
            role: "user",
            content: question,
          },
        ],
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Azure AI request failed: ${response.status}`);
  }

  const data = await response.json();
  const reply = data.choices?.[0]?.message?.content;

  if (typeof reply !== "string") {
    throw new Error("Invalid Azure AI response");
  }

  return reply;
}