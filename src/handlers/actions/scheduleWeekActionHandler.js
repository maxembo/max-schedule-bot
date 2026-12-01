import { parseIsoScheduleDate } from "../../schedule/scheduleDate.js";
import { createScheduleWeekKeyboard } from "../../schedule/scheduleKeyboard.js";

export function createScheduleWeekActionHandler() {
	return async function scheduleWeekActionHandler(ctx) {
		const parts = ctx.match?.[1]?.split(":") ?? [];

		if (parts.length !== 2) {
			await ctx.answerOnCallback({ notification: "Некорректная дата" });
			return;
		}

		const anchorDate = parseIsoScheduleDate(parts[0]);
		const selectedDate = parseIsoScheduleDate(parts[1]);

		if (!anchorDate || !selectedDate) {
			await ctx.answerOnCallback({ notification: "Некорректная дата" });
			return;
		}

		const attachments = createScheduleWeekKeyboard({
			anchorDate: anchorDate,
			selectedDate,
		});

		await ctx.answerOnCallback({
			message: { text: "Выберите дату", attachments },
		});
	};
}
