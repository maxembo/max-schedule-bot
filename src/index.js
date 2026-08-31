import { loadConfig } from "./config.js";
import { createApp } from "./app.js";
import { Bot } from "@maxhub/max-bot-api";
import { ScheduleRepository } from "./repositories/ScheduleRepository.js";
import { createPools } from "./db/pool.js";
import { UserRepository } from "./repositories/UserRepository.js";

try {
	const config = loadConfig();
	const pools = createPools(config.postgres);

	const bot = createApp({
		bot: new Bot(config.botToken),
		scheduleRepository: new ScheduleRepository(pools.schedule),
		userRepository: new UserRepository(pools.users),
	});

	await bot.start();
} catch (error) {
	console.error(`Не удалось запустить бота: ${error.message}`);
	process.exitCode = 1;
}
