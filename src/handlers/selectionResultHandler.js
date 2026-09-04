import {
	createGroupSaveMessage,
	createTeacherSaveMessage,
} from "../messages.js";
import { getScheduleDate } from "../scheduleDate.js";
import { createScheduleNavigationKeyboard } from "../scheduleKeyboard.js";

export function createSelectionResultHandler({ userSelectionService }) {
	const saveStrategies = {
		group: {
			save: (chatId, id) =>
				userSelectionService.setGroupByIdAsync({
					chatId,
					groupId: id,
				}),
			createMessage: createGroupSaveMessage,
		},
		teacher: {
			save: (chatId, id) =>
				userSelectionService.setTeacherByIdAsync({
					chatId,
					teacherId: id,
				}),
			createMessage: createTeacherSaveMessage,
		},
	};
	return async function selectionResultHandler(ctx) {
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
		const text = strategy.createMessage(selectedName);
		const attachments = createScheduleNavigationKeyboard({ selectedDate });

		await ctx.answerOnCallback({
			message: { text, format: "markdown", attachments },
		});
	};
}
