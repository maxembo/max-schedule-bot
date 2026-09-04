import { createOnboardingMessage } from "../messages.js";
import { createSelectionKeyboard } from "../selectionKeyboard.js";

export function createStartHandler({
	userRepository,
	conversationStateRepository,
}) {
	return async function startHandler(ctx) {
		const selection = await userRepository.getCurrentSelection(ctx.chatId);

		await conversationStateRepository.clearAsync(ctx.chatId);

		const text = createOnboardingMessage(selection);

		await ctx.reply(text, {
			format: "markdown",
			attachments: createSelectionKeyboard(),
		});
	};
}
