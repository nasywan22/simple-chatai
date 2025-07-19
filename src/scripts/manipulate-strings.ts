export class ManipulateStrings {
	public removeTags(tag: string, input: string): string {
		const safeTag = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

		const regex = new RegExp(`<${safeTag}>(.*?)<\\/${safeTag}>`, "g");

		return input.replace(regex, "");
	}

	public removeThinkText(txt: string) {
		const cursor = 0;

		const start = txt.indexOf("<think>", cursor);
		var end = txt.indexOf("</think>", start);

		if (start === -1 || end === -1) {
			return txt; // No <think> tags found, return original text
		}

		end += "</think>".length;
		return txt.slice(0, start) + txt.slice(end);
	}
}
