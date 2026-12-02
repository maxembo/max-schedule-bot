import { test } from "node:test";
import assert from "node:assert/strict";

import { createScheduleNavigationRows } from "../src/schedule/scheduleKeyboard.js";



test("Кнопки Сегодня и Завтра передают действия, а не сохраненнные даты", () => {
	const rows = createScheduleNavigationRows({ selectedDate: "2026-11-04" });

	const todayButton = rows[0][0];
	const tomorrowButton = rows[0][1];

	assert.equal(todayButton.payload, "schedule:today");
	assert.equal(tomorrowButton.payload, "schedule:tomorrow");
});
