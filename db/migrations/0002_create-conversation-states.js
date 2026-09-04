export const up = (pgm) => {
	pgm.createTable("conversation_states", {
		chat_id: {
			type: "bigint",
			primaryKey: true,
		},
		mode: {
			type: "text",
			notNull: true,
		},
		expires_at: {
			type: "timestamp with time zone",
			notNull: true,
		},
	});
};

export const down = (pgm) => {
	pgm.dropTable("conversation_states");
};
