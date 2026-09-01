import { createGetGroupsHandler } from "./handlers/getGroupsHandler.js";
import { createSetGroupHandler } from "./handlers/setGroupHandler.js";
import { createSetTeacherHandler } from "./handlers/setTeacherHandler.js";
import { startHandler } from "./handlers/startHandler.js";

export function createApp({ bot, scheduleRepository, userRepository }) {
	bot.api.setMyCommands([
		{
			name: "start",
			description: "Приветственное сообщение",
		},
		{
			name: "get",
			description: "Получить расписание на сегодня",
		},
		{
			name: "get_groups",
			description: "Показать список групп",
		},
	]);

	bot.on("bot_started", startHandler);

	bot.command(/^start$/i, startHandler);

	bot.command(
		/^set_group(?:\s+(.+))?$/i,
		createSetGroupHandler({ userRepository, scheduleRepository }),
	);

	bot.command(
		/^set_teacher(?:\s+(.+))?$/i,
		createSetTeacherHandler({ userRepository, scheduleRepository }),
	);

	bot.command(/^get_groups$/i, createGetGroupsHandler({ scheduleRepository }));

	bot.on("message_created", async (ctx) => {
		const text = ctx.message?.body?.text;

		if (typeof text !== "string" || text.trim() === "") {
			return;
		}

		await ctx.reply("Неизвестная команда");
	});

	bot.catch((err, ctx) => {
		console.log(err);
	});

	return bot;
}
