import { createHelpMessage } from "../../messages.js";
import { createBackToMainKeyboard } from "../../selection/selectionKeyboard.js";

export function createHelpCommandHandler({ conversationStateRepository }) {
	return async function helpCommandHandler(ctx) {
		await conversationStateRepository.clearAsync(ctx.chatId);
		await ctx.reply(createHelpMessage(), {
			format: "markdown",
			attachments: createBackToMainKeyboard(),
		});
	};
}
