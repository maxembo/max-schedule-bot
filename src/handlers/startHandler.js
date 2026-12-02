import { createOnboardingMessage } from "../messages.js";
import { createSelectionKeyboard } from "../selection/selectionKeyboard.js";

export function createStartHandler({
	userRepository,
	conversationStateRepository,
}) {
	return async function startHandler(ctx) {
		const selections = await userRepository.getSelections(ctx.chatId);

		await conversationStateRepository.clearAsync(ctx.chatId);

		const text = createOnboardingMessage(selections);

		await ctx.reply(text, {
			format: "markdown",
			attachments: createSelectionKeyboard(selections),
		});
	};
}
