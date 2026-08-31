export class UserRepository {
	#pool;

	constructor(pool) {
		this.#pool = pool;
	}

	async createUserIfNotExist(chatId) {
		const connection = await this.#pool.query(
			`
            INSERT INTO users (Id)
            SELECT $1
            WHERE NOT EXISTS (
                SELECT 1 FROM users WHERE Id = $1
            );`,
			[chatId],
		);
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
		this.createUserIfNotExist(chatId);
		const connection = await this.#pool.query(
			`
            UPDATE users SET CurrentStatus = 1, SearchValue = $2 WHERE Id = $1
            `,
			[chatId, value],
		);
	}

	async setTeacher(chatId, value) {
		this.createUserIfNotExist(chatId);
		const connection = await this.#pool.query(
			`
            UPDATE users SET CurrentStatus = 2, SearchValue = $2 WHERE Id = $1
            `,
			[chatId, value],
		);
	}
}
