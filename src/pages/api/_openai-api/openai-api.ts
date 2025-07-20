import { OpenAI } from "openai";

const client = new OpenAI({
	baseURL: "https://api.aimlapi.com/v1",
	// apiKey:
	// 	process.env.GALLAHARD_OPENAI_KEY as string,
});

export function chatAI(prompt: string): Promise<string | null> {
	const aiResponse: Promise<string | null> = client.chat.completions
		.create({
			model: "google/gemma-3n-e4b-it",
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
