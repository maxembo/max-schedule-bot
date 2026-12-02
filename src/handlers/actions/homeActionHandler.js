import { createOnboardingMessage } from "../../messages.js";
import { createSelectionKeyboard } from "../../selection/selectionKeyboard.js";

export function createHomeActionHandler({
	userRepository,
	conversationStateRepository,
}) {
	return async function homeActionHandler(ctx) {
		const selections = await userRepository.getSelections(ctx.chatId);

		await conversationStateRepository.clearAsync(ctx.chatId);

		await ctx.answerOnCallback({
			message: {
				text: createOnboardingMessage(selections),
				format: "markdown",
				attachments: createSelectionKeyboard(selections),
			},
		});
	};
}
