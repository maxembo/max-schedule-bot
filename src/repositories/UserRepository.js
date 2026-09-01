import { UserSelectionType } from "../userSelectionType.js";

export class UserRepository {
	#pool;

	constructor(pool) {
		this.#pool = pool;
	}

	async getCurrentSelection(chatId) {
		const result = await this.#pool.query(
			`SELECT currentstatus AS "currentStatus",
							searchvalue AS "searchValue"
			FROM users
			WHERE id = $1
	`,
			[chatId],
		);
		return result.rows[0] ?? null;
	}

	async setGroup(chatId, value) {
		await this.#setSelection(chatId, UserSelectionType.GROUP, value);
	}

	async setTeacher(chatId, value) {
		await this.#setSelection(chatId, UserSelectionType.TEACHER, value);
	}

	async #setSelection(chatId, currentStatus, searchValue) {
		await this.#pool.query(
			`
			INSERT INTO users (id,currentstatus, searchvalue)
			VALUES ($1,$2,$3)
			ON CONFLICT (id) DO UPDATE
			SET currentstatus = EXCLUDED.currentstatus,
					searchValue = EXCLUDED.searchvalue
`,
			[chatId, currentStatus, searchValue],
		);
	}
}
