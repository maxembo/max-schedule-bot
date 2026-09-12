const requiredVariables = [
	"BOT_TOKEN",
	"PGUSER",
	"PGPASSWORD",
	"PGHOST_SCHD",
	"PGHOST_USR",
	"PGPORT",
];

export function loadConfig(env = process.env) {
	const missingVariables = requiredVariables.filter(
		(name) => !env[name]?.trim(),
	);

	if (missingVariables.length > 0) {
		throw new Error(
			`Не заданы обязательные переменные окружения: ${missingVariables.join(", ")}`,
		);
	}

	const port = Number(env.PGPORT);

	if (!Number.isInteger(port) || port <= 0 || port > 65535) {
		throw new Error("PGPORT должен быть корректным номером порта");
	}

	return {
		botToken: env.BOT_TOKEN,
		schedulePostgres: {
			host: env.PGHOST_SCHD,
			port,
			user: env.PGUSER,
			password: env.PGPASSWORD,
		},
		usersPostgres: {
			host: env.PGHOST_USR,
			port,
			user: env.PGUSER,
			password: env.PGPASSWORD,
		},
	};
}
