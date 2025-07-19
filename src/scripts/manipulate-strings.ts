export class ManipulateStrings {
	public removeTags(tag: string, input: string): string {
		const safeTag = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

		const regex = new RegExp(`<${safeTag}>(.*?)<\\/${safeTag}>`, "g");

		return input.replace(regex, "");
	}

	public removeThinkText(input: string): string {
		const txtArr = input.split("<think>");
		const filteredArr = txtArr.filter((word) => !word.startsWith("think:"));
		return filteredArr.join(" ");
	}
}
