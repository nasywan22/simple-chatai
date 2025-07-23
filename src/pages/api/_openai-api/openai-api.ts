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

export async function AI_Summarizer(
	url: string,
	language: string
): Promise<string | unknown> {
	if (language.length < 2 || language.length > 3) {
		throw new Error("Language code must be 2 or 3 characters long.");
	}

	// const res = await fetch("https://api.apyhub.com/ai/summarize-url", {
	// 	method: "POST",
	// 	headers: {
	// 		"Content-Type": "application/json",
	// 		"apy-token":
	// 			"APY0GbcOPXb3HzaFPNHqykvytGAr2wSuNPExk5My7TnJp4TeP2tD1D0dwL54c1Iv84n",
	// 	},
	// 	body: JSON.stringify({
	// 		url: url,
	// 		summary_length: "medium",
	// 		output_language: language,
	// 	}),
	// });

	const res = await fetch(
		"https://774a9925-e997-4743-aa0f-ad9487214d87.mock.pstmn.io",
		{
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				url: url,
				summary_length: "medium",
				output_language: language,
			}),
		}
	);

	const { data } = await res.json();

	if (data.length === 0 || !data.summary) {
		throw new Error(
			data.message || "No summary available for the provided URL."
		);
	}

	return data.summary;
}
