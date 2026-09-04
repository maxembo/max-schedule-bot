export class ConversationStateRepository {
	#pool;

	constructor(pool) {
		this.#pool = pool;
	}

	async setSearchModeAsync(chatId, mode) {
		await this.#pool.query(
			`
			INSERT INTO conversation_states (chat_id, mode, expires_at)
			VALUES ($1, $2, NOW() + INTERVAL '10 minutes')
			ON CONFLICT (chat_id) DO UPDATE
			SET mode = EXCLUDED.mode,
					expires_at = EXCLUDED.expires_at
			`,
			[chatId, mode],
		);
	}

	async consumeSearchModeAsync(chatId) {
		const result = await this.#pool.query(
			`
			WITH consumed_state AS (
							DELETE FROM conversation_states
							WHERE chat_id = $1
							RETURNING mode, expires_at
			)
			SELECT mode
			FROM consumed_state
			WHERE expires_at > NOW()
			`,
			[chatId],
		);

		return result.rows[0]?.mode ?? null;
	}

	async clearAsync(chatId) {
		return this.#pool.query(
			`
			DELETE FROM conversation_states
			WHERE chat_id = $1
			`,
			[chatId],
		);
	}
}
