"use client";

import { useState } from "react";
import { ManipulateStrings } from "@/scripts/manipulate-strings";

export default function main() {
	const StrUtils = new ManipulateStrings();

	const [text, setText] = useState<string | null>("hello world");
	const [userInput, setUserInput] = useState("");

	function doSomething(txt: string) {
		return (e: React.MouseEvent<HTMLButtonElement>) => {
			e.preventDefault();
			setText("Loading...");

			fetch("/api/endpoint-openai-api", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ userInput: txt }),
			})
				.then((response) => {
					if (!response.ok) {
						throw new Error("Network response was not ok");
					}
					return response.json();
				})
				.then((data) => {
					const { response } = data;

					const newAIResponse = StrUtils.removeThinkText(response);

					setText(newAIResponse || "No response from AI");
				})
				.catch((error) => {
					console.error("Error:", error);
					setText("An error occurred while fetching the AI response.");
				});
		};
	}

	return (
		<div className='flex flex-col items-center justify-center min-h-screen'>
			<div className='flex flex-row items-center justify-center mb-4'>
				<input
					type='text'
					placeholder='input a text here...'
					value={userInput}
					onChange={(e) => setUserInput(e.target.value)}
				/>
				<button
					className='cursor-pointer'
					onClick={doSomething(userInput)}>
					send
				</button>
			</div>

			<p>{text}</p>
		</div>
	);
}
