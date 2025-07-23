import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactStrictMode: true,
	swcMinify: true,
	esModuleInterop: true,
	module: {
		rules: [
			{
				test: /\.tsx?$/,
				exclude: /node_modules/,
				use: {
					loader: "ts-loader",
					options: {
						transpileOnly: true,
					},
				},
			},
		],
	},
	serverComponentsExternalPackages: ["@openai"],
	serverActionsExternalPackages: ["@openai"],
	serverActionsAllowlist: ["chatAI", "AI_Summarizer"],
	serverActionsAllowlistPatterns: ["/api/endpoint-openai-api"],
};

export default nextConfig;
