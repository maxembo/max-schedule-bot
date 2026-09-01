import { messages } from "./messages.js";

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

	bot.on("bot_started", async (ctx) => {
		ctx.reply(messages.hello, { format: "markdown" });
	});

	bot.command("start", async (ctx) => {
		ctx.reply(messages.hello, { format: "markdown" });
	});

	bot.on("message_created", async (ctx) => {
		const cmd = ctx.message.body.text.split(" ")[0];
		const value = ctx.message.body.text.split(" ")[1];
		let isValid = false;

		switch (cmd) {
			case "/set_group":
				isValid = await scheduleRepository.isValidGroupAsync(value);

				if (!isValid) {
					await ctx.reply("Такой группы нет :(");
					break;
				}

				try {
					await userRepository.setGroup(ctx.chatId, value);
				} catch (error) {
					console.error("Не удалось сохранить группу", error);
					await ctx.reply("Не удалось сохранить группу. Попробуйте ещё раз");
				}

				await ctx.reply(`Группа ${value} установлена`);
				break;

			case "/set_teacher":
				isValid = await scheduleRepository.isValidTeacherAsync(value);

				if (!isValid) {
					await ctx.reply("Преподаватель не найден");
					break;
				}

				try {
					await userRepository.setTeacher(ctx.chatId, value);
				} catch (error) {
					console.error("Не удалось сохранить преподавателя", error);
					await ctx.reply(
						"Не удалось сохранить преподавателя. Попробуйте ещё раз",
					);
					break;
				}

				await ctx.reply(`Расписание для преподавателя ${value} установлено`);
				break;

			case "/get_groups":
				const groups = await scheduleRepository.getGroupsAsync(value);

				if (groups.length === 0) {
					await ctx.reply("Список групп пустой");
					break;
				}

				const groupNames = groups
					.slice(0, 20)
					.map((group) => `• ${group.GroupName}`)
					.join("\n");

				await ctx.reply(`Первые 20 групп:\n${groupNames}`);
				break;

			default:
				ctx.reply("Неизвестная команда");
				break;
		}
	});

	bot.catch((err, ctx) => {
		console.log(err);
	});

	return bot;
}
