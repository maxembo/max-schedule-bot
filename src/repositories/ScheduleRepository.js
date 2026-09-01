export class ScheduleRepository {
	#pool;

	constructor(pool) {
		this.#pool = pool;
	}

	async getGroupsAsync({ search = "", page = 1, pageSize = 20 } = {}) {
		const offset = (page - 1) * pageSize;

		const result = await this.#pool.query(
			`
			SELECT "Id", "GroupName"
			FROM "Groups"
			WHERE "GroupName" ILIKE $1
			ORDER BY "GroupName", "Id"
			OFFSET $2 LIMIT $3
			`,
			[`%${search}%`, offset, pageSize + 1],
		);

		return {
			items: result.rows.slice(0, pageSize),
			hasNext: result.rows.length > pageSize,
		};
	}

	async getTeachersAsync({ search = "", page = 1, pageSize = 20 } = {}) {
		const offset = (page - 1) * pageSize;
		const result = await this.#pool.query(
			`
			SELECT "Name"
			FROM "Teachers"
			WHERE "Name" ILIKE $1
			ORDER BY "Name", "Id"
			OFFSET $2 LIMIT $3
			`,
			[`%${search}%`, offset, pageSize + 1],
		);
		return {
			items: result.rows.slice(0, pageSize),
			hasNext: result.rows.length > pageSize,
		};
	}

	async getAuditoriesAsync() {
		const result = await this.#pool.query(
			'SELECT "Id", "Name" FROM "Auditories"',
		);

		return result.rows;
	}

	async isValidGroupAsync(groupName) {
		const result = await this.#pool.query(
			'SELECT "Id", "GroupName" FROM "Groups" WHERE "GroupName" = $1',
			[groupName],
		);
		return result.rowCount > 0;
	}

	async isValidTeacherAsync(teacherName) {
		const result = await this.#pool.query(
			'SELECT "Id", "Name" FROM "Teachers" WHERE "Name" = $1',
			[teacherName],
		);
		return result.rowCount > 0;
	}
}
