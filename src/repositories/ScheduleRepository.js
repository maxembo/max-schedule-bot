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
			SELECT "Id","Name"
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

	async getScheduleByGroupAsync({ date, groupName }) {
		return this.#getScheduleAsync({
			date,
			selectionColumn: 'g."GroupName"',
			selectionValue: groupName,
		});
	}

	async getScheduleByTeacherAsync({ date, teacherName }) {
		return this.#getScheduleAsync({
			date,
			selectionColumn: 't."Name"',
			selectionValue: teacherName,
		});
	}

	async getGroupByIdAsync(groupId) {
		const result = await this.#pool.query(
			`
			SELECT "Id", "GroupName"
			FROM "Groups"
			WHERE "Id" = $1
			`,
			[groupId],
		);

		return result.rows[0] ?? null;
	}

	async getTeacherByIdAsync(teacherId) {
		const result = await this.#pool.query(
			`
			SELECT "Id", "Name"
			FROM "Teachers"
			WHERE "Id" = $1
			`,
			[teacherId],
		);

		return result.rows[0] ?? null;
	}

	async #getScheduleAsync({ date, selectionColumn, selectionValue }) {
		const result = await this.#pool.query(
			`SELECT
				l."Time" AS "lessonNumber",
  			l."TimeStart" AS "startTime",
  			l."TimeEnd" AS "endTime",
  			l."Subject" AS "subject",
  			l."Type" AS "lessonType",
				l."Subgroup" AS "subgroup",
				g."GroupName" AS "groupName",
				t."Name" AS "teacherName",
				a."Name" AS "auditoryName"
			FROM "Lessons" l
			LEFT JOIN "Groups" g ON g."Id" = l."GroupId"
			LEFT JOIN "Teachers" t ON t."Id" = l."TeacherId"
			LEFT JOIN "Auditories" a ON a."Id" = l."AuditoryId"
			WHERE to_date(l."Date", 'DD-MM-YYYY') = $1::date
  			AND ${selectionColumn} = $2
			ORDER BY l."Time", l."Subgroup", l."Id"`,
			[date, selectionValue],
		);
		return result.rows;
	}
}
