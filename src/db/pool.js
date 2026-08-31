import { Pool } from "pg";

export function createPools(postgresConfig) {
	return {
		schedule: new Pool({ ...postgresConfig, database: "schedule" }),
		users: new Pool({ ...postgresConfig, database: "bot_schedule" }),
	};
}
