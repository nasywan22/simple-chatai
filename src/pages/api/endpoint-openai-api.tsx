import type { NextApiRequest, NextApiResponse } from "next";
import { chatAI } from "./_openai-api/openai-api";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse
) {
	if (req.method !== "POST") {
		return res.status(405).json({ error: "Method not allowed" });
	}

	const { userInput } = req.body; // user data from the request body

	if (!userInput) {
		return res.status(400).json({ error: "No input provided" });
	}

	try {
		const response = await chatAI(userInput);

		if (!response) {
			return res.status(500).json({ error: "Failed to get AI response" });
		}

		return res.status(200).json({ response });
	} catch (error) {
		console.error("Error processing request:", error);
		return res.status(500).json({ error: "Internal server error" });
	}
}
