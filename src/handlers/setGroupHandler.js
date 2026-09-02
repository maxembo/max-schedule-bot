import { createGroupSaveMessage } from "../messages.js";

export function createSetGroupHandler({ userRepository, scheduleRepository }) {
	return async function setGroupHandler(ctx) {
		const value = ctx.match?.[1]?.replace(/\s+/g, " ").trim();

		if (!value) {
			await ctx.reply("Использование: /set_group <название группы>");
			return;
		}

		const isValid = await scheduleRepository.isValidGroupAsync(value);

		if (!isValid) {
			await ctx.reply("Такой группы нет :(");
			return;
		}

		try {
			await userRepository.setGroup(ctx.chatId, value);
		} catch (error) {
			console.error("Не удалось сохранить группу", error);
			await ctx.reply("Не удалось сохранить группу. Попробуйте ещё раз");
			return;
		}

		const text = createGroupSaveMessage(value);
		await ctx.reply(text, { format: "markdown" });
	};
}
