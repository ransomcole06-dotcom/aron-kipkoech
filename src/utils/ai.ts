/**
 * Client-side helper to communicate with our server-side Gemini proxy endpoint.
 */
export async function generateWithAI(
  prompt: string,
  systemInstruction?: string,
  temperature = 0.7,
  jsonSchema?: any
): Promise<any> {
  try {
    const response = await fetch("/api/ai/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        systemInstruction,
        temperature,
        jsonSchema,
      }),
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Failed to generate AI response.");
    }

    const data = await response.json();
    return data.result;
  } catch (error: any) {
    console.error("AI Generation Error:", error);
    throw error;
  }
}
