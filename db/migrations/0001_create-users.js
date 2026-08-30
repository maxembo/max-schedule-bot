export const up = (pgm) => {
	pgm.createTable(
		"users",
		{
			id: {
				type: "bigint",
				primaryKey: true,
			},
			currentstatus: {
				type: "integer",
				notNull: true,
				default: 0,
			},
			searchvalue: {
				type: "text",
			},
		},
		{
			ifNotExists: true,
		},
	);
};

export const down = (pgm) => {
	pgm.dropTable("users", {
		ifExists: true,
	});
};
