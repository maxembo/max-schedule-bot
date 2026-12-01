import { formatSchedule } from "../../schedule/scheduleFormatter.js";
import { getScheduleDate } from "../../schedule/scheduleDate.js";
import { createScheduleNavigationKeyboard } from "../../schedule/scheduleKeyboard.js";

export function createGetScheduleCommandHandler({
	scheduleService,
	daysOffset = 0,
	getCurrentDate = getScheduleDate,
}) {
	return async function getScheduleCommandHandler(ctx) {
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

		await ctx.reply(text, { format: "markdown", attachments });
	};
}
