import { UserSelectionType } from "../userSelectionType.js";

export class UserRepository {
	#pool;

	constructor(pool) {
		this.#pool = pool;
	}

	async getSelections(chatId) {
		const result = await this.#pool.query(
			`
			SELECT
  			active_type AS "activeType",
  			group_name AS "groupName",
  			teacher_name AS "teacherName"
  		FROM users
  		WHERE id = $1
			`,
			[chatId],
		);
		return result.rows[0] ?? null;
	}

	async setGroup(chatId, groupName) {
		await this.#pool.query(
			`
			INSERT INTO users (id, active_type, group_name)
			VALUES ($1, $2, $3)
			ON CONFLICT (id) DO UPDATE
			SET active_type = EXCLUDED.active_type,
					group_name = EXCLUDED.group_name
			`,
			[chatId, UserSelectionType.GROUP, groupName],
		);
	}

	async setTeacher(chatId, teacherName) {
		await this.#pool.query(
			`
			INSERT INTO users (id, active_type, teacher_name)
			VALUES ($1, $2, $3)
			ON CONFLICT (id) DO UPDATE
			SET active_type = EXCLUDED.active_type,
					teacher_name = EXCLUDED.teacher_name
			`,
			[chatId, UserSelectionType.TEACHER, teacherName],
		);
	}

	async setActiveSelection(chatId, activeType) {
		const result = await this.#pool.query(
			`
			UPDATE users
			SET active_type = $2::integer
			WHERE id = $1
							AND (
										($2::integer = $3::integer AND group_name IS NOT NULL)
									OR
										($2::integer = $4::integer AND teacher_name IS NOT NULL)
									)
			RETURNING
							active_type AS "activeType",
							group_name AS "groupName",
							teacher_name AS "teacherName"
			`,
			[chatId, activeType, UserSelectionType.GROUP, UserSelectionType.TEACHER],
		);

		return result.rows[0] ?? null;
	}
}
