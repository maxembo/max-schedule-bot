import { createGetGroupsHandler } from "./handlers/getGroupsHandler.js";
import { createGetGroupsPageHandler } from "./handlers/getGroupsPageHandler.js";
import { createGetTeachersPageHandler } from "./handlers/getTeachersPageHandler.js";
import { createGetTeachersHandler } from "./handlers/getTeachersHandler.js";
import { createSetGroupHandler } from "./handlers/setGroupHandler.js";
import { createSetTeacherHandler } from "./handlers/setTeacherHandler.js";
import { createGetScheduleHandler } from "./handlers/getScheduleHandler.js";
import { createStartHandler } from "./handlers/startHandler.js";
import { createGetScheduleByDateHandler } from "./handlers/getScheduleByDateHandler.js";
import { createScheduleCallbackHandler } from "./handlers/scheduleCallbackHandler.js";
import { createScheduleWeekCallbackHandler } from "./handlers/scheduleWeekCallbackHandler.js";

export function createApp({
	bot,
	scheduleRepository,
	userRepository,
	scheduleService,
}) {
	const startHandler = createStartHandler({ userRepository });

	bot.api.setMyCommands([
		{
			name: "start",
			description: "Приветственное сообщение",
		},
		{
			name: "help",
			description: "Показать инструкцию",
		},
		{
			name: "schedule",
			description: "Получить расписание по выбранной дате",
		},
		{
			name: "today",
			description: "Получить расписание на сегодня",
		},
		{
			name: "tomorrow",
			description: "Получить расписание на завтра",
		},
		{
			name: "get_groups",
			description: "Показать список групп",
		},
		{
			name: "set_group",
			description: "Установить группу для получения расписания",
		},
		{
			name: "get_teachers",
			description: "Показать список преподавателей",
		},
		{
			name: "set_teacher",
			description: "Установить преподавателя для получения расписания",
		},
	]);

	bot.on("bot_started", startHandler);

	bot.command(/^(?:start|help)$/i, startHandler);

	bot.command(
		/^schedule(?:\s+(.+))?$/i,
		createGetScheduleByDateHandler({ scheduleService }),
	);

	bot.command(
		/^(?:get|today)$/i,
		createGetScheduleHandler({ scheduleService }),
	);

	bot.command(
		/^tomorrow$/i,
		createGetScheduleHandler({ scheduleService, daysOffset: 1 }),
	);

	bot.command(
		/^set_group(?:\s+(.+))?$/i,
		createSetGroupHandler({ userRepository, scheduleRepository }),
	);

	bot.command(
		/^set_teacher(?:\s+(.+))?$/i,
		createSetTeacherHandler({ userRepository, scheduleRepository }),
	);

	bot.command(
		/^get_groups(?:\s+(.+))?$/i,
		createGetGroupsHandler({ scheduleRepository }),
	);

	bot.command(
		/^get_teachers(?:\s+(.+))?$/i,
		createGetTeachersHandler({ scheduleRepository }),
	);

	bot.action(
		/^schedule:(.*)$/,
		createScheduleCallbackHandler({ scheduleService }),
	);

	bot.action(/^week:(.*)$/, createScheduleWeekCallbackHandler());

	bot.action(
		/^groups:(\d+):(.*)$/,
		createGetGroupsPageHandler({ scheduleRepository }),
	);

	bot.action(
		/^teachers:(\d+):(.*)$/,
		createGetTeachersPageHandler({ scheduleRepository }),
	);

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
