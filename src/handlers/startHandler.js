import { messages } from "../messages.js";

export async function startHandler(ctx) {
	await ctx.reply(messages.hello, { format: "markdown" });
}
