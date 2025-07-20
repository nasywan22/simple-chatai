import { OpenAI } from "openai";

const client = new OpenAI({
	baseURL: "https://router.huggingface.co/v1",
	apiKey:
		process.env.HUGGINGFACE_API_KEY || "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",
});

export function chatAI(prompt: string): Promise<string | null> {
	const aiResponse: Promise<string | null> = client.chat.completions
		.create({
			model: "deepseek-ai/DeepSeek-R1:fireworks-ai",
			messages: [
				{
					role: "user",
					content: prompt,
				},
			],
		})
		.then((response) => {
			return response.choices[0].message.content;
		})
		.catch((error: any): string => {
			console.error("Error fetching AI response:", error);
			return `An error occurred while fetching the AI response. The error: ${error.message}`;
		});

	return aiResponse;
}
