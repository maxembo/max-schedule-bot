import test from "node:test";
import assert from "node:assert/strict";

import {
	getScheduleDate,
	parseIsoScheduleDate,
} from "../src/schedule/scheduleDate.js";

test("Сегодня определяется по московскому времени", () => {
	const now = new Date("2026-11-04T21:30:00Z");

	const result = getScheduleDate({ now });

	assert.equal(result, "2026-11-05");
});

test("Завтра после последнего дня месяца — первое число", () => {
	const now = new Date("2026-11-30T09:00:00Z");

	const result = getScheduleDate({ now, daysOffset: 1 });

	assert.equal(result, "2026-12-01");
});

test("Завтра после 31 декабря — 1 января следующего года", () => {
	const now = new Date("2026-12-31T09:00:00Z");

	const result = getScheduleDate({ now, daysOffset: 1 });

	assert.equal(result, "2027-01-01");
});

test("Конкретная дата сохраняется без изменений", () => {
	const result = parseIsoScheduleDate("2026-10-26");

	assert.equal(result, "2026-10-26");
});

test("Несуществующая дата отклоняется", () => {
	const result = parseIsoScheduleDate("2026-02-30");

	assert.equal(result, null);
});
