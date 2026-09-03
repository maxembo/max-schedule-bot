import { formatSchedule } from "../formatters/scheduleFormatter.js";
import { parseIsoScheduleDate } from "../scheduleDate.js";
import { createScheduleNavigationKeyboard } from "../scheduleKeyboard.js";

export function createScheduleCallbackHandler({ scheduleService }) {
	return async function scheduleCallbackHandler(ctx) {
		const date = parseIsoScheduleDate(ctx.match?.[1]);
		if (!date) {
			await ctx.answerOnCallback({ notification: "Некорректная дата" });
			return;
		}

		const result = await scheduleService.getScheduleAsync({
			chatId: ctx.chatId,
			date,
		});

		const text = formatSchedule(result);

		const attachments =
			result.status === "not_selected"
				? []
				: createScheduleNavigationKeyboard({ selectedDate: date });

		await ctx.answerOnCallback({ message: { text, attachments } });
	};
}
