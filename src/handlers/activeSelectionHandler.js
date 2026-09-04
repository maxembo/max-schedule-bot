import { createOnboardingMessage } from "../messages.js";
import { createSelectionKeyboard } from "../selectionKeyboard.js";
import { UserSelectionType } from "../userSelectionType.js";

const activeTypes = Object.freeze({
	group: UserSelectionType.GROUP,
	teacher: UserSelectionType.TEACHER,
});

export function createActiveSelectionHandler({ userRepository }) {
	return async function activeSelectionHandler(ctx) {
		const type = ctx.match?.[1];
		const activeType = activeTypes[type];

		if (!activeType) {
			await ctx.answerOnCallback({
				notification: "Некорректный тип расписания",
			});
			return;
		}

		try {
			const selections = await userRepository.setActiveSelection(
				ctx.chatId,
				activeType,
			);
			if (!selections) {
				await ctx.answerOnCallback({
					notification: "Сначала сохраните этот вариант расписания",
				});
				return;
			}

			await ctx.answerOnCallback({
				message: {
					text: createOnboardingMessage(selections),
					format: "markdown",
					attachments: createSelectionKeyboard(selections),
				},
			});
		} catch (error) {
			console.error("Не удалось переключить активное расписание", error);

			await ctx.answerOnCallback({
				notification: "Не удалось переключить расписание",
			});
		}
	};
}
