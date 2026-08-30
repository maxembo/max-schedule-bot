export class ScheduleRepository {
	#pool;

	constructor(pool) {
		this.#pool = pool;
	}

	async getGroupsAsync() {
		const result = await this.#pool.query(
			'SELECT "Id", "GroupName" FROM "Groups"',
		);

		return result.rows;
	}

	async getTeachersAsync() {
		const result = await this.#pool.query(
			'SELECT "Id", "Name" FROM "Teachers"',
		);

		return result.rows;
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
