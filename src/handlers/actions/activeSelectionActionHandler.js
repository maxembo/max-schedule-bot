import { formatSchedule } from "../../schedule/scheduleFormatter.js";
import {
	getScheduleDate,
	parseIsoScheduleDate,
} from "../../schedule/scheduleDate.js";
import { createSelectionKeyboard } from "../../selection/selectionKeyboard.js";
import { UserSelectionType } from "../../userSelectionType.js";

const activeTypes = Object.freeze({
	group: UserSelectionType.GROUP,
	teacher: UserSelectionType.TEACHER,
});

export function createActiveSelectionActionHandler({
	userRepository,
	scheduleService,
}) {
	return async function activeSelectionActionHandler(ctx) {
		const type = ctx.match?.[1];
		const dateValue = ctx.match?.[2];
		const date = dateValue
			? parseIsoScheduleDate(dateValue)
			: getScheduleDate();
		const activeType = activeTypes[type];

		if (!activeType || !date) {
			await ctx.answerOnCallback({
				notification: "Некорректный тип расписания",
			});
			return;
		}

		try {
			const updatedSelections = await userRepository.setActiveSelection(
				ctx.chatId,
				activeType,
			);
			if (!updatedSelections) {
				await ctx.answerOnCallback({
					notification: "Сначала сохраните этот вариант расписания",
				});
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
		} catch (error) {
			console.error("Не удалось переключить активное расписание", error);

			await ctx.answerOnCallback({
				notification: "Не удалось переключить расписание",
			});
		}
	};
}
