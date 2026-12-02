import { createSelectionResultsKeyboard } from "../../selection/selectionKeyboard.js";

export function createSelectionSearchMessageHandler({
	conversationStateRepository,
	scheduleRepository,
}) {
	return async function selectionSearchMessageHandler(ctx) {
		const searchStrategies = {
			group: {
				search: (parameters) => scheduleRepository.getGroupsAsync(parameters),
				notFoundMessage: "Группы не найдены. Попробуйте другой запрос",
			},
			teacher: {
				search: (parameters) => scheduleRepository.getTeachersAsync(parameters),
				notFoundMessage: "Преподаватели не найдены. Попробуйте другой запрос",
			},
		};
		const search = ctx.message?.body?.text?.replace(/\s+/g, " ").trim();
		if (!search) {
			return null;
		}

		const mode = await conversationStateRepository.consumeSearchModeAsync(
			ctx.chatId,
		);

		if (!mode) {
			await ctx.reply("Неизвестная команда");
			return;
		}

		const strategy = searchStrategies[mode];

		if (!strategy) {
			await ctx.reply("Не удалось определить режим поиска");
			return;
		}

		const result = await strategy.search({
			search,
			page: 1,
			pageSize: 10,
		});

		if (result.items.length === 0) {
			await conversationStateRepository.setSearchModeAsync(ctx.chatId, mode);

			await ctx.reply(strategy.notFoundMessage);
			return;
		}

		const attachments = createSelectionResultsKeyboard({
			type: mode,
			items: result.items,
			page: 1,
			search,
			hasNext: result.hasNext,
		});

		const text =
			mode === "group" ? "Выберите группу:" : "Выберите преподавателя:";

		await ctx.reply(text, { attachments });
	};
}
