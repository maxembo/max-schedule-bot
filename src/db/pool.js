import { Pool } from "pg";

export function createPools(schedulePostgresConfig, usersPostgresConfig) {
	return {
		schedule: new Pool({
			...schedulePostgresConfig,
			database: "schedule",
			connectionTimeoutMillis: 5000,
		}),
		users: new Pool({ ...usersPostgresConfig, database: "bot_schedule" }),
	};
}
