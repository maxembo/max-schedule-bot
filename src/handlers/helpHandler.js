import { createHelpMessage } from "../messages.js";
import { createBackToMainKeyboard } from "../selectionKeyboard.js";

export function createHelpHandler({ conversationStateRepository }) {
	return async function helpHandler(ctx) {
		await conversationStateRepository.clearAsync(ctx.chatId);
		await ctx.reply(createHelpMessage(), {
			format: "markdown",
			attachments: createBackToMainKeyboard(),
		});
	};
}
