import { createTeacherSaveMessage } from "../messages.js";

export function createSetTeacherHandler({
	userRepository,
	scheduleRepository,
}) {
	return async function setTeacherHandler(ctx) {
		const value = ctx.match?.[1]?.replace(/\s+/g, " ").trim();

		if (!value) {
			await ctx.reply("Использование: /set_teacher <ФИО преподавателя>");
			return;
		}

		const isValid = await scheduleRepository.isValidTeacherAsync(value);

		if (!isValid) {
			await ctx.reply("Преподаватель не найден");
			return;
		}

		try {
			await userRepository.setTeacher(ctx.chatId, value);
		} catch (error) {
			console.error("Не удалось сохранить преподавателя", error);
			await ctx.reply("Не удалось сохранить преподавателя. Попробуйте ещё раз");
			return;
		}

		const text = createTeacherSaveMessage(value);
		await ctx.reply(text, { format: "markdown" });
	};
}
