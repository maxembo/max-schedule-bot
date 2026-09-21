import { formatSchedule } from "../../formatters/scheduleFormatter.js";
import { parseScheduleDate } from "../../scheduleDate.js";
import { createScheduleNavigationKeyboard } from "../../scheduleKeyboard.js";

export function createGetScheduleByDateCommandHandler({ scheduleService }) {
	return async function getScheduleByDateCommandHandler(ctx) {
		const value = ctx.match?.[1]?.trim();
		if (!value) {
			await ctx.reply("Использование: /schedule ДД.ММ.ГГГГ");
			return;
		}

		const date = parseScheduleDate(value);
		if (!date) {
			await ctx.reply(
				"Некорректная дата. Используйте формат ДД.ММ.ГГГГ, например: /schedule 09.06.2026",
			);
			return;
		}

		const result = await scheduleService.getScheduleAsync({
			chatId: ctx.chatId,
			date,
		});

		const text = formatSchedule(result);

		const attachments = ["not_selected", "selection_unavailable"].includes(
			result.status,
		)
			? []
			: createScheduleNavigationKeyboard({ selectedDate: date });

		await ctx.reply(text, { format: "markdown", attachments });
	};
}
