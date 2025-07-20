"use client";

import type React from "react";

import { useState } from "react";
import { ManipulateStrings } from "@/scripts/manipulate-strings";

export default function main() {
	const StrUtils = new ManipulateStrings();

	const [text, setText] = useState<string | null>("");
	const [userInput, setUserInput] = useState("");

	const [isLoading, setIsLoading] = useState(false);

	function doSomething(txt: string) {
		if (!txt.trim()) return;

		setIsLoading(true);
		setText("Thinking...");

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

		setIsLoading(false);
		setUserInput(""); // Clear input after sending
	}

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		doSomething(userInput);
	};

	return (
		<div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4'>
			<div className='w-full max-w-2xl'>
				{/* Header */}
				<div className='text-center mb-8'>
					<div className='flex items-center justify-center mb-4'>
						<div className='w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3'>
							<svg
								className='w-5 h-5 text-white'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z'
								/>
							</svg>
						</div>
						<h1 className='text-3xl font-bold text-gray-800'>
							AI Chat Assistant
						</h1>
					</div>
					<p className='text-gray-600'>
						Ask me anything and I'll help you out!
					</p>
				</div>

				{/* Chat Container */}
				<div className='bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6'>
					{/* Messages Area */}
					<div className='min-h-[300px] mb-6 p-4 bg-gray-50 rounded-xl border border-gray-100 overflow-auto'>
						{text ? (
							<div className='flex justify-start'>
								<div className='max-w-xs lg:max-w-md px-4 py-3 bg-blue-600 text-white rounded-2xl rounded-tl-md shadow-md'>
									<p className='text-sm leading-relaxed'>{text}</p>
								</div>
							</div>
						) : (
							<div className='flex items-center justify-center h-full text-gray-400'>
								<div className='text-center'>
									<div className='w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-3'>
										<svg
											className='w-6 h-6'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z'
											/>
										</svg>
									</div>
									<p className='text-sm'>Start a conversation...</p>
								</div>
							</div>
						)}

						{isLoading && (
							<div className='flex justify-start mt-4'>
								<div className='max-w-xs lg:max-w-md px-4 py-3 bg-gray-200 rounded-2xl rounded-tl-md shadow-sm'>
									<div className='flex space-x-1'>
										<div className='w-2 h-2 bg-gray-500 rounded-full animate-bounce'></div>
										<div
											className='w-2 h-2 bg-gray-500 rounded-full animate-bounce'
											style={{ animationDelay: "0.1s" }}></div>
										<div
											className='w-2 h-2 bg-gray-500 rounded-full animate-bounce'
											style={{ animationDelay: "0.2s" }}></div>
									</div>
								</div>
							</div>
						)}
					</div>

					{/* Input Area */}
					<form
						onSubmit={handleSubmit}
						className='flex gap-3'>
						<input
							type='text'
							placeholder='Type your message here...'
							value={userInput}
							onChange={(e) => setUserInput(e.target.value)}
							disabled={isLoading}
							className='flex-1 px-5 py-3 text-base text-gray-900 placeholder-gray-400 border-2 border-gray-200 rounded-full focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed'
						/>
						<button
							type='submit'
							disabled={isLoading || !userInput.trim()}
							className='px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-full transition-all duration-200 shadow-lg hover:shadow-xl focus:ring-4 focus:ring-blue-100 focus:outline-none flex items-center justify-center min-w-[60px]'>
							{isLoading ? (
								<div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin'></div>
							) : (
								<svg
									className='w-4 h-4'
									fill='none'
									stroke='currentColor'
									viewBox='0 0 24 24'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2}
										d='M12 19l9 2-9-18-9 18 9-2zm0 0v-8'
									/>
								</svg>
							)}
						</button>
					</form>
				</div>

				{/* Footer */}
				<div className='text-center mt-6 text-sm text-gray-500'>
					<p>
						Powered by AI • Built with Next.js • Copyright © Gallahard
						(Nasywan). All rights reserved.
					</p>
				</div>
			</div>
		</div>
	);
}
