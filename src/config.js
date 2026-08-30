const requiredVariables = [
	"BOT_TOKEN",
	"PGUSER",
	"PGPASSWORD",
	"PGHOST",
	"PGPORT",
];

export function loadConfig(env = process.env) {
	const missingVariables = requiredVariables.filter(
		(name) => !env[name]?.trim(),
	);

	if (missingVariables.length > 0) {
		throw new Error(
			`Не заданы или неправильные переменные окружения: ${missingVariables.join(", ")}`,
		);
	}

	const port = Number(env.PGPORT);

	if (!Number.isInteger(port) || port <= 0 || port > 65535) {
		throw new Error("PGPORT должен быть корректным номером порта");
	}

	return {
		botToken: env.BOT_TOKEN,
		postgres: {
			host: env.PGHOST,
			port,
			user: env.PGUSER,
			password: env.PGPASSWORD,
		},
	};
}
