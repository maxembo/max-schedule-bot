import { formatSchedule } from "../../schedule/scheduleFormatter.js";
import {
	getScheduleDate,
	parseIsoScheduleDate,
} from "../../schedule/scheduleDate.js";
import { createSelectionKeyboard } from "../../selection/selectionKeyboard.js";

export function createScheduleActionHandler({ scheduleService }) {
	return async function scheduleActionHandler(ctx) {
		const value = ctx.match?.[1];

		let date;

		switch (value) {
			case "today":
				date = getScheduleDate();
				break;
			case "tomorrow":
				date = getScheduleDate({ daysOffset: 1 });
				break;
			default:
				date = parseIsoScheduleDate(value);
		}

		if (!date) {
			await ctx.answerOnCallback({ notification: "Некорректная дата" });
			return;
		}

		const result = await scheduleService.getScheduleAsync({
			chatId: ctx.chatId,
			date,
		});

		await ctx.answerOnCallback({
			message: {
				text: formatSchedule(result),
				format: "markdown",
				attachments: createSelectionKeyboard(result.selections, date, {
					showMainMenu: true,
				}),
			},
		});
	};
}
