import { createOnboardingMessage } from "../messages.js";

export function createStartHandler({ userRepository }) {
	return async function startHandler(ctx) {
		const selection = await userRepository.getCurrentSelection(ctx.chatId);
		const text = createOnboardingMessage(selection);

		await ctx.reply(text, { format: "markdown" });
	};
}
