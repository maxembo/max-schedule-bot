import { loadConfig } from "./config.js";
import { createApp } from "./app.js";
import { Bot } from "@maxhub/max-bot-api";
import { ScheduleRepository } from "./repositories/ScheduleRepository.js";
import { createPools } from "./db/pool.js";
import { UserRepository } from "./repositories/UserRepository.js";
import { ScheduleService } from "./services/ScheduleService.js";
import { ConversationStateRepository } from "./repositories/ConversationStateRepository.js";
import { UserSelectionService } from "./services/UserSelectionService.js";
import { botCommands } from "./botCommands.js";

try {
	const config = loadConfig();
	const pools = createPools(config.schedulePostgres, config.usersPostgres);

	const scheduleRepository = new ScheduleRepository(pools.schedule);
	const userRepository = new UserRepository(pools.users);
	const conversationStateRepository = new ConversationStateRepository(
		pools.users,
	);

	const scheduleService = new ScheduleService({
		userRepository: userRepository,
		scheduleRepository: scheduleRepository,
	});
	const userSelectionService = new UserSelectionService({
		userRepository,
		scheduleRepository,
	});

	const bot = createApp({
		bot: new Bot(config.botToken),
		scheduleRepository: scheduleRepository,
		userRepository: userRepository,
		scheduleService,
		conversationStateRepository,
		userSelectionService,
	});

	await bot.api.setMyCommands(botCommands);
	await bot.start();
} catch (error) {
	const code = error.cause?.code;

	console.error(
		`Не удалось запустить бота: ${error.message}${code ? ` (${code})` : ""}`,
	);
	process.exitCode = 1;
}
