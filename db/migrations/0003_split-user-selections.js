export const up = (pgm) => {
	pgm.renameColumn("users", "currentstatus", "active_type");

	pgm.addColumns("users", {
		group_name: {
			type: "text",
		},
		teacher_name: {
			type: "text",
		},
	});

	pgm.sql(
		`
			UPDATE users
			SET group_name = searchvalue
			WHERE active_type = 1;

			UPDATE users
			SET teacher_name = searchvalue
			WHERE active_type = 2;
`,
	);

	pgm.dropColumns("users", "searchvalue");
};

export const down = (pgm) => {
	pgm.addColumns("users", {
		searchvalue: {
			type: "text",
		},
	});

	pgm.sql(`
  		UPDATE users
  		SET searchvalue = CASE
  			WHEN active_type = 1 THEN group_name
  			WHEN active_type = 2 THEN teacher_name
  			ELSE NULL
  		END;
  	`);

	pgm.dropColumns("users", ["group_name", "teacher_name"]);

	pgm.renameColumn("users", "active_type", "currentstatus");
};
