import { formatSchedule } from "../../formatters/scheduleFormatter.js";
import { getScheduleDate } from "../../scheduleDate.js";
import { createSelectionKeyboard } from "../../selectionKeyboard.js";

export function createSelectionResultActionHandler({
	userSelectionService,
	userRepository,
	scheduleService,
}) {
	const saveStrategies = {
		group: {
			save: (chatId, id) =>
				userSelectionService.setGroupByIdAsync({
					chatId,
					groupId: id,
				}),
		},
		teacher: {
			save: (chatId, id) =>
				userSelectionService.setTeacherByIdAsync({
					chatId,
					teacherId: id,
				}),
		},
	};
	return async function selectionResultActionHandler(ctx) {
		const type = ctx.match?.[1];
		const id = Number(ctx.match?.[2]);
		const strategy = saveStrategies[type];

		if (!strategy || !Number.isInteger(id) || id <= 0) {
			await ctx.answerOnCallback({
				notification: "Некорректный результат выбора",
			});
			return;
		}

		let selectedName;
		try {
			selectedName = await strategy.save(ctx.chatId, id);
		} catch (error) {
			console.error("Не удалось сохранить выбранное расписание", error);

			await ctx.answerOnCallback({
				notification: "Не удалось сохранить выбор. Попробуйте ещё раз",
			});
			return;
		}

		if (!selectedName) {
			await ctx.answerOnCallback({
				notification: "Выбранная запись больше не существует",
			});
			return;
		}

		const selectedDate = getScheduleDate();

		const result = await scheduleService.getScheduleAsync({
			chatId: ctx.chatId,
			date: selectedDate,
		});

		const selections = await userRepository.getSelections(ctx.chatId);
		const text = formatSchedule(result);

		const attachments = createSelectionKeyboard(selections, selectedDate);

		await ctx.answerOnCallback({
			notification: "Выбор сохранён",
			message: {
				text,
				format: "markdown",
				attachments,
			},
		});
	};
}
