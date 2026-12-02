import { createGetGroupsCommandHandler } from "./handlers/commands/getGroupsCommandHandler.js";
import { createGetGroupsPageActionHandler } from "./handlers/actions/getGroupsPageActionHandler.js";
import { createGetTeachersPageActionHandler } from "./handlers/actions/getTeachersPageActionHandler.js";
import { createGetTeachersCommandHandler } from "./handlers/commands/getTeachersCommandHandler.js";
import { createSetGroupCommandHandler } from "./handlers/commands/setGroupCommandHandler.js";
import { createSetTeacherCommandHandler } from "./handlers/commands/setTeacherCommandHandler.js";
import { createGetScheduleCommandHandler } from "./handlers/commands/getScheduleCommandHandler.js";
import { createStartHandler } from "./handlers/startHandler.js";
import { createGetScheduleByDateCommandHandler } from "./handlers/commands/getScheduleByDateCommandHandler.js";
import { createScheduleActionHandler } from "./handlers/actions/scheduleActionHandler.js";
import { createScheduleWeekActionHandler } from "./handlers/actions/scheduleWeekActionHandler.js";
import { createSelectionPromptActionHandler } from "./handlers/actions/selectionPromptActionHandler.js";
import { createSelectionResultActionHandler } from "./handlers/actions/selectionResultActionHandler.js";
import { createSelectionSearchMessageHandler } from "./handlers/messages/selectionSearchMessageHandler.js";
import { createActiveSelectionActionHandler } from "./handlers/actions/activeSelectionActionHandler.js";
import { createHelpActionHandler } from "./handlers/actions/helpActionHandler.js";
import { createHomeActionHandler } from "./handlers/actions/homeActionHandler.js";
import { createHelpCommandHandler } from "./handlers/commands/helpCommandHandler.js";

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

	bot.on("bot_started", startHandler);

	bot.command(/^start$/i, startHandler);

	bot.command(
		/^help$/i,
		createHelpCommandHandler({ conversationStateRepository }),
	);

	bot.command(
		/^schedule(?:\s+(.+))?$/i,
		createGetScheduleByDateCommandHandler({ scheduleService }),
	);

	bot.command(
		/^(?:get|today)$/i,
		createGetScheduleCommandHandler({ scheduleService }),
	);

	bot.command(
		/^tomorrow$/i,
		createGetScheduleCommandHandler({ scheduleService, daysOffset: 1 }),
	);

	bot.command(
		/^set_group(?:\s+(.+))?$/i,
		createSetGroupCommandHandler({ userSelectionService }),
	);

	bot.command(
		/^set_teacher(?:\s+(.+))?$/i,
		createSetTeacherCommandHandler({ userSelectionService }),
	);

	bot.command(
		/^get_groups(?:\s+(.+))?$/i,
		createGetGroupsCommandHandler({ scheduleRepository }),
	);

	bot.command(
		/^get_teachers(?:\s+(.+))?$/i,
		createGetTeachersCommandHandler({ scheduleRepository }),
	);

	bot.action(
		/^menu:(?:home|schedule)$/,
		createHomeActionHandler({
			userRepository,
			conversationStateRepository,
		}),
	);

	bot.action(
		/^menu:help$/,
		createHelpActionHandler({ conversationStateRepository }),
	);

	bot.action(
		/^activate:(group|teacher)(?::(\d{4}-\d{2}-\d{2}))?$/,
		createActiveSelectionActionHandler({ userRepository, scheduleService }),
	);

	bot.action(
		/^choose:(group|teacher)$/,
		createSelectionPromptActionHandler({ conversationStateRepository }),
	);

	bot.action(
		/^select:(group|teacher):(\d+)$/,
		createSelectionResultActionHandler({
			userSelectionService,
			scheduleService,
		}),
	);

	bot.action(
		/^schedule:(.*)$/,
		createScheduleActionHandler({ scheduleService }),
	);

	bot.action(/^week:(.*)$/, createScheduleWeekActionHandler());

	bot.action(
		/^groups:(\d+):(.*)$/,
		createGetGroupsPageActionHandler({ scheduleRepository }),
	);

	bot.action(
		/^teachers:(\d+):(.*)$/,
		createGetTeachersPageActionHandler({ scheduleRepository }),
	);

	bot.on(
		"message_created",
		createSelectionSearchMessageHandler({
			conversationStateRepository,
			scheduleRepository,
		}),
	);

	bot.catch(async (error, ctx) => {
		console.error("Необработанная ошибка бота", error);

		const message = "Произошла ошибка. Попробуйте ещё раз или откройте /start.";

		try {
			if (ctx.callback) {
				await ctx.answerOnCallback({
					notification: message,
				});
				return;
			}

			if (ctx.chatId) {
				await ctx.reply(message);
			}
		} catch (notificationError) {
			console.error(
				"Не удалось сообщить пользователю об ошибке",
				notificationError,
			);
		}
	});

	return bot;
}
