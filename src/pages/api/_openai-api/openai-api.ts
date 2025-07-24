import { OpenAI } from "openai";
import { streamText } from "ai";

const client = new OpenAI({
	baseURL: "https://api.aimlapi.com/v1",
	// apiKey:
	// 	process.env.GALLAHARD_OPENAI_KEY as string,
});

export function chatAI(prompt: string): Promise<string | unknown> {
	const res = client.chat.completions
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
			if (response.choices.length === 0) {
				throw new Error("No response from AI.");
			}

			const choice = response.choices[0];
			if (!choice.message || !choice.message.content) {
				throw new Error("No content in AI response.");
			}

			const result = streamText({
				// @ts-ignore
				text: choice.message.content,
				// @ts-ignore
				streaming: true,
			});

			return result;
		})
		.catch((error): string => {
			console.error("Error fetching AI response:", error);
			return `An error occurred while fetching the AI response. The error: ${error.message}`;
		});

	return res;
}

export async function AI_Summarizer(
	url: string,
	language: string
): Promise<string | unknown> {
	if (language.length < 2 || language.length > 3) {
		throw new Error("Language code must be 2 or 3 characters long.");
	}

	const res = await fetch("https://api.apyhub.com/ai/summarize-url", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"apy-token":
				"APY0GbcOPXb3HzaFPNHqykvytGAr2wSuNPExk5My7TnJp4TeP2tD1D0dwL54c1Iv84n",
		},
		body: JSON.stringify({
			url: url,
			summary_length: "medium",
			output_language: language,
		}),
	});

	// const res = await fetch(
	// 	"https://03abf5d9-d9f9-4b66-81c8-2bd4b47fedea.mock.pstmn.io/api-test",
	// 	{
	// 		method: "POST",
	// 		headers: {
	// 			"Content-Type": "application/json",
	// 		},
	// 		body: JSON.stringify({
	// 			url: url,
	// 			summary_length: "medium",
	// 			output_language: language,
	// 		}),
	// 	}
	// );

	const apiRes = await res.json();

	const { data, error } = apiRes;

	if (error) {
		throw new Error(
			error.message || "Failed to fetch summary from the AI service."
		);
	}

	if (!data.summary) {
		throw new Error(
			data.message || "No summary available for the provided URL."
		);
	}

	return data.summary;
}
