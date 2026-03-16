import OpenAI from "openai";

const MODEL = process.env.OPENAI_MODEL || "gpt-5-mini-2025-08-07";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL || "https://v98store.com/v1",
});

export async function runPromptWithWebSearch(
  prompt: string,
): Promise<ReadableStream<Uint8Array>> {
  const response = await openai.responses.create({
    model: MODEL,
    tools: [{ type: "web_search_preview" }],
    input: prompt,
    stream: true,
  });

  const encoder = new TextEncoder();

  return new ReadableStream({
    async start(controller) {
      try {
        for await (const event of response) {
          if (
            event.type === "response.output_text.delta" &&
            "delta" in event
          ) {
            controller.enqueue(encoder.encode(event.delta as string));
          }
        }
        controller.close();
      } catch (error) {
        controller.error(error);
      }
    },
  });
}

export async function runPromptNonStreaming(
  prompt: string,
): Promise<string> {
  const response = await openai.responses.create({
    model: MODEL,
    tools: [{ type: "web_search_preview" }],
    input: prompt,
  });

  let text = "";
  for (const item of response.output) {
    if (item.type === "message") {
      for (const content of item.content) {
        if (content.type === "output_text") {
          text += content.text;
        }
      }
    }
  }
  return text;
}

export default openai;
