import { formatSchedule } from "../formatters/scheduleFormatter.js";
import { getScheduleDate } from "../scheduleDate.js";
import { createScheduleNavigationKeyboard } from "../scheduleKeyboard.js";

export function createGetScheduleHandler({
	scheduleService,
	daysOffset = 0,
	getCurrentDate = getScheduleDate,
}) {
	return async function getScheduleHandler(ctx) {
		const date = getCurrentDate({ daysOffset });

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

		await ctx.reply(text, { attachments });
	};
}
