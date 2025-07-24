"use client";

import type React from "react";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

type Mode = "chat" | "summarize";

export default function main() {
	const [text, setText] = useState<string | null>("");
	const [userInput, setUserInput] = useState("");

	// Trackers
	const [isLoading, setIsLoading] = useState(false);
	// Mode state
	const [currentMode, setCurrentMode] = useState<Mode>("chat");

	// Summarize state
	const [url, setUrl] = useState("");
	const [language, setLanguage] = useState("EN");
	const [summary, setSummary] = useState("");
	const [isSummarizing, setIsSummarizing] = useState(false);

	function doSomething(txt: string) {
		if (!txt.trim()) return;

		setIsLoading(true);
		setText("Thinking...");

		fetch("/api/endpoint-openai-api", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ userInput: txt, AiMode: currentMode }),
		})
			.then(
				(
					response: Response
				): Promise<{ summaryResult?: string; error?: string }> => {
					if (!response.ok) {
						throw new Error("Network response was not ok");
					}
					return response.json();
				}
			)
			.then((data: { summaryResult?: string }): void => {
				const { summaryResult } = data;
				setText(summaryResult || "No response from AI");
			})
			.catch((error?: string): void => {
				console.error("Error:", error);
				setText("An error occurred while fetching the AI response.");
			});

		setIsLoading(false);
		setUserInput(""); // Clear input after sending
	}

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
		e.preventDefault();
		doSomething(userInput);
	};

	const handleSummarize = async (
		e: React.FormEvent<HTMLFormElement>
	): Promise<void> => {
		e.preventDefault();
		if (!url.trim()) return;

		setIsSummarizing(true);
		setSummary(
			`Summary of ${url} in ${
				language === "EN" ? "English" : "Indonesian"
			}: This is a simulated summary of the webpage content. The page discusses various topics and provides valuable information to readers.`
		);

		try {
			const res: Response = await fetch("/api/endpoint-openai-api", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ url, language, AiMode: currentMode }),
			});

			if (!res.ok) {
				throw new Error(res.statusText);
			}

			const aiResponse = await res.json();
			setSummary(
				aiResponse.summaryResult || "No summary available for the provided URL."
			);
		} catch (error) {
			console.error("Error fetching summary:", error);
			setSummary(`An error occurred while fetching the summary: ${error}`);
		}

		setIsSummarizing(false);
	};

	const resetSummary = () => {
		setUrl("");
		setLanguage("EN");
		setSummary("");
		setIsSummarizing(false);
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
						<h1 className='text-3xl font-bold text-gray-800'>AI Assistant</h1>
					</div>
					<p className='text-gray-600'>Chat with AI or summarize web pages!</p>
				</div>

				{/* Mode Toggle Buttons */}
				<div className='flex mb-6 bg-white/60 backdrop-blur-sm rounded-full p-1 shadow-lg'>
					<button
						onClick={() => setCurrentMode("chat")}
						className={`flex-1 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
							currentMode === "chat"
								? "bg-blue-600 text-white shadow-md"
								: "text-gray-600 hover:text-blue-600"
						}`}>
						<div className='flex items-center justify-center gap-2'>
							<svg
								className='w-4 h-4'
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
							Chat
						</div>
					</button>
					<button
						onClick={() => {
							setCurrentMode("summarize");
							resetSummary();
						}}
						className={`flex-1 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
							currentMode === "summarize"
								? "bg-blue-600 text-white shadow-md"
								: "text-gray-600 hover:text-blue-600"
						}`}>
						<div className='flex items-center justify-center gap-2'>
							<svg
								className='w-4 h-4'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
								/>
							</svg>
							Summarize Page
						</div>
					</button>
				</div>

				{/* Main Container */}
				<div className='bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6'>
					{currentMode === "chat" ? (
						// Chat Mode
						<>
							{/* Messages Area */}
							<div className='min-h-[300px] mb-6 p-4 bg-gray-50 rounded-xl border border-gray-100'>
								{text ? (
									<div className='flex justify-start'>
										<div className='max-w-xs lg:max-w-md px-4 py-3 bg-blue-600 text-white rounded-2xl rounded-tl-md shadow-md'>
											<p className='text-sm leading-relaxed whitespace-pre-wrap'>
												<ReactMarkdown>{text}</ReactMarkdown>
											</p>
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

							{/* Chat Input Area */}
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
						</>
					) : (
						// Summarize Mode
						<div className='space-y-6'>
							<div className='text-center'>
								<h2 className='text-xl font-semibold text-gray-800 mb-2'>
									Summarize Web Page
								</h2>
								<p className='text-gray-600 text-sm'>
									Enter a URL to get an AI-powered summary
								</p>
							</div>

							{/* Summarize Form */}
							<form
								onSubmit={handleSummarize}
								className='space-y-4'>
								{/* URL Input */}
								<div>
									<label
										htmlFor='url'
										className='block text-sm font-medium text-gray-700 mb-2'>
										URL
									</label>
									<input
										type='url'
										id='url'
										value={url}
										onChange={(e) => setUrl(e.target.value)}
										placeholder='https://example.com'
										disabled={isSummarizing}
										className='w-full px-4 py-3 text-gray-900 placeholder-gray-400 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed'
										required
									/>
								</div>

								{/* Language Dropdown */}
								<div>
									<label
										htmlFor='language'
										className='block text-sm font-medium text-gray-700 mb-2'>
										Language
									</label>
									<select
										id='language'
										value={language}
										onChange={(e) => setLanguage(e.target.value)}
										disabled={isSummarizing}
										className='w-full px-4 py-3 text-gray-900 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed'>
										<option value='EN'>EN (English)</option>
										<option value='ID'>ID (Indonesian)</option>
									</select>
								</div>

								{/* Submit Button */}
								<button
									type='submit'
									disabled={isSummarizing || !url.trim()}
									className='w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl focus:ring-4 focus:ring-blue-100 focus:outline-none flex items-center justify-center gap-2'>
									{isSummarizing ? (
										<>
											<div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin'></div>
											Summarizing...
										</>
									) : (
										<>
											<svg
												className='w-4 h-4'
												fill='none'
												stroke='currentColor'
												viewBox='0 0 24 24'>
												<path
													strokeLinecap='round'
													strokeLinejoin='round'
													strokeWidth={2}
													d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
												/>
											</svg>
											Summarize
										</>
									)}
								</button>
							</form>

							{/* Summary Output */}
							{summary && (
								<div className='mt-6 p-4 bg-gray-50 rounded-xl border border-gray-100'>
									<h3 className='text-lg font-medium text-gray-800 mb-3 flex items-center gap-2'>
										<svg
											className='w-5 h-5 text-blue-600'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
											/>
										</svg>
										Summary
									</h3>
									<div className='prose prose-sm max-w-none'>
										<p className='text-gray-700 leading-relaxed'>{summary}</p>
									</div>
								</div>
							)}
						</div>
					)}
				</div>

				{/* Footer */}
				<div className='text-center mt-6 text-sm text-gray-500'>
					<p>Powered by AI • Built with Next.js</p>
				</div>
			</div>
		</div>
	);
}
