import { createHelpMessage, createOnboardingMessage } from "../messages.js";
import { getScheduleDate } from "../scheduleDate.js";
import { createScheduleNavigationKeyboard } from "../scheduleKeyboard.js";
import {
	createBackToMainKeyboard,
	createSelectionKeyboard,
} from "../selectionKeyboard.js";

export function createMenuCallbackHandler({
	userRepository,
	conversationStateRepository,
}) {
	return async function menuCallbackHandler(ctx) {
		const action = ctx.match?.[1];

		switch (action) {
			case "home":
				const selections = await userRepository.getSelections(ctx.chatId);

				await conversationStateRepository.clearAsync(ctx.chatId);

				await ctx.answerOnCallback({
					message: {
						text: createOnboardingMessage(selections),
						format: "markdown",
						attachments: createSelectionKeyboard(selections),
					},
				});
				return;
			case "schedule":
				const selectedDate = getScheduleDate();

				await ctx.answerOnCallback({
					message: {
						text: "📅 Выберите дату расписания:",
						attachments: createScheduleNavigationKeyboard({
							selectedDate,
						}),
					},
				});
				return;
			case "help":
				await conversationStateRepository.clearAsync(ctx.chatId);

				await ctx.answerOnCallback({
					message: {
						text: createHelpMessage(),
						format: "markdown",
						attachments: createBackToMainKeyboard(),
					},
				});
				return;
			default:
				await ctx.answerOnCallback({
					notification: "Неизвестное действие меню",
				});
		}
	};
}
