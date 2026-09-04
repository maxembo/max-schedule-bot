import { createGroupSaveMessage } from "../messages.js";

export function createSetGroupHandler({ userSelectionService }) {
	return async function setGroupHandler(ctx) {
		const value = ctx.match?.[1]?.replace(/\s+/g, " ").trim();

		if (!value) {
			await ctx.reply("Использование: /set_group <название группы>");
			return;
		}

		try {
			const selectedName = await userSelectionService.setGroupAsync({
				chatId: ctx.chatId,
				groupName: value,
			});
			if (!selectedName) {
				await ctx.reply("Такой группы нет :(");
				return;
			}
		} catch (error) {
			console.error("Не удалось сохранить группу", error);
			await ctx.reply("Не удалось сохранить группу. Попробуйте ещё раз");
			return;
		}

		const text = createGroupSaveMessage(value);
		await ctx.reply(text, { format: "markdown" });
	};
}
