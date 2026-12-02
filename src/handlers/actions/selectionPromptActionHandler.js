import { ConversationMode } from "../../conversationMode.js";
import { createBackToMainKeyboard } from "../../selection/selectionKeyboard.js";

export function createSelectionPromptActionHandler({
	conversationStateRepository,
}) {
	const prompts = {
		[ConversationMode.GROUP]:
			"Введите часть названия группы, например: АС2-251",
		[ConversationMode.TEACHER]:
			"Введите часть фамилии преподавателя, например: Иванов",
	};
	return async function selectionPromptActionHandler(ctx) {
		const mode = ctx.match?.[1];
		const prompt = prompts[mode];
		if (!prompt) {
			await ctx.answerOnCallback({ notification: "Неизвестный режим выбора" });
			return;
		}

		await conversationStateRepository.setSearchModeAsync(ctx.chatId, mode);

		await ctx.answerOnCallback({
			message: { text: prompt, attachments: createBackToMainKeyboard() },
		});
	};
}
