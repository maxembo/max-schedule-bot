import { createTeacherSaveMessage } from "../messages.js";
import { getScheduleDate } from "../scheduleDate.js";
import { createScheduleNavigationKeyboard } from "../scheduleKeyboard.js";

export function createSetTeacherHandler({ userSelectionService }) {
	return async function setTeacherHandler(ctx) {
		const value = ctx.match?.[1]?.replace(/\s+/g, " ").trim();

		if (!value) {
			await ctx.reply("Использование: /set_teacher <ФИО преподавателя>");
			return;
		}

		try {
			const selectedName = await userSelectionService.setTeacherAsync({
				chatId: ctx.chatId,
				teacherName: value,
			});
			if (!selectedName) {
				await ctx.reply("Преподаватель не найден");
				return;
			}
		} catch (error) {
			console.error("Не удалось сохранить преподавателя", error);
			await ctx.reply("Не удалось сохранить преподавателя. Попробуйте ещё раз");
			return;
		}

		const text = createTeacherSaveMessage(value);
		const selectedDate = getScheduleDate();
		const attachments = createScheduleNavigationKeyboard({ selectedDate });

		await ctx.reply(text, {
			format: "markdown",
			attachments,
		});
	};
}
