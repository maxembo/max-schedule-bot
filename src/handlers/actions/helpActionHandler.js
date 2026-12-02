import { createHelpMessage } from "../../messages.js";
import { createBackToMainKeyboard } from "../../selection/selectionKeyboard.js";

export function createHelpActionHandler({ conversationStateRepository }) {
	return async function helpActionHandler(ctx) {
		await conversationStateRepository.clearAsync(ctx.chatId);
		await ctx.answerOnCallback({
			message: {
				text: createHelpMessage(),
				format: "markdown",
				attachments: createBackToMainKeyboard(),
			},
		});
	};
}
