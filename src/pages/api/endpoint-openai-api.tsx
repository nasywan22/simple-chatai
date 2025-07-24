import type { NextApiRequest, NextApiResponse } from "next";
import { chatAI, AI_Summarizer } from "./_openai-api/openai-api";

type userInputTypeObject = {
	AiMode: string;
	url: string;
	language: string;
	userInput: string;
};

function sendRequestToAI(
	userInputs: userInputTypeObject
): Promise<string | null | unknown> {
	const AiMode: any = userInputs.AiMode || "chat"; // Default to chat mode if not specified

	switch (AiMode.trim().toLowerCase()) {
		case "chat":
			return chatAI(userInputs.userInput);
		case "summarize":
			return AI_Summarizer(
				userInputs.url,
				userInputs.language.trim().toLowerCase()
			);
	}

	return Promise.reject(new Error("Invalid AI mode specified."));
}

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse
): Promise<void> {
	if (req.method !== "POST") {
		return res.status(405).json({ error: "Method not allowed" });
	}

	const userInput: userInputTypeObject = req.body; // user data from the request body

	if (!userInput) {
		return res.status(400).json({ error: "No input provided" });
	}

	try {
		const response: string | null | unknown = await sendRequestToAI(userInput);
		return res.status(200).json({ summaryResult: response });
	} catch (errorMessage) {
		console.error("Error processing request:", errorMessage);
		return res.status(500).json({ errorMessage });
	}
}
