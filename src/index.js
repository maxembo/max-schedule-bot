import { loadConfig } from "./config.js";
import { createApp } from "./app.js";

try {
	const config = loadConfig();
	const bot = createApp(config);

	await bot.start();
} catch (error) {
	console.error(`Не удалось запустить бота: ${error.message}`);
	process.exitCode = 1;
}
