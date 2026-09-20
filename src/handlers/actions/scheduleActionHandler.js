import { formatSchedule } from "../../formatters/scheduleFormatter.js";
import { parseIsoScheduleDate } from "../../scheduleDate.js";
import { createSelectionKeyboard } from "../../selectionKeyboard.js";

export function createScheduleActionHandler({
	scheduleService,
	userRepository,
}) {
	return async function scheduleActionHandler(ctx) {
		const date = parseIsoScheduleDate(ctx.match?.[1]);
		if (!date) {
			await ctx.answerOnCallback({ notification: "Некорректная дата" });
			return;
		}

		const result = await scheduleService.getScheduleAsync({
			chatId: ctx.chatId,
			date,
		});

		const selections = await userRepository.getSelections(ctx.chatId);

		const text = formatSchedule(result);

		const attachments = createSelectionKeyboard(selections, date);

		await ctx.answerOnCallback({
			message: {
				text,
				format: "markdown",
				attachments,
			},
		});
	};
}
