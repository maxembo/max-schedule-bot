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
import { createSelectionPromptHandler } from "./handlers/selectionPromptHandler.js";
import { createSelectionResultHandler } from "./handlers/selectionResultHandler.js";
import { createSelectionSearchHandler } from "./handlers/selectionSearchHandler.js";
import { createActiveSelectionHandler } from "./handlers/activeSelectionHandler.js";
import { createHelpHandler } from "./handlers/helpHandler.js";
import { createMenuCallbackHandler } from "./handlers/menuCallbackHandler.js";

export function createApp({
	bot,
	scheduleRepository,
	userRepository,
	scheduleService,
	conversationStateRepository,
	userSelectionService,
}) {
	const startHandler = createStartHandler({
		userRepository,
		conversationStateRepository,
	});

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

	bot.command(/^start$/i, startHandler);

	bot.command(/^help$/i, createHelpHandler({ conversationStateRepository }));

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
		createSetGroupHandler({ userSelectionService }),
	);

	bot.command(
		/^set_teacher(?:\s+(.+))?$/i,
		createSetTeacherHandler({ userSelectionService }),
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
		/^menu:(home|schedule|help)$/,
		createMenuCallbackHandler({ userRepository, conversationStateRepository }),
	);

	bot.action(
		/^activate:(group|teacher)$/,
		createActiveSelectionHandler({ userRepository }),
	);

	bot.action(
		/^choose:(group|teacher)$/,
		createSelectionPromptHandler({ conversationStateRepository }),
	);

	bot.action(
		/^select:(group|teacher):(\d+)$/,
		createSelectionResultHandler({ userSelectionService }),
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

	bot.on(
		"message_created",
		createSelectionSearchHandler({
			conversationStateRepository,
			scheduleRepository,
		}),
	);

	bot.catch((err, ctx) => {
		console.log(err);
	});

	return bot;
}
