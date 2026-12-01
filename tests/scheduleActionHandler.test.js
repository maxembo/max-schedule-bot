import test from "node:test";
import assert from "node:assert/strict";
import { createScheduleActionHandler } from "../src/handlers/actions/scheduleActionHandler.js";
import { getScheduleDate } from "../src/schedule/scheduleDate.js";
import {
	createScheduleNavigationRows,
	createScheduleWeekKeyboard,
} from "../src/schedule/scheduleKeyboard.js";

let receivedDate;

const scheduleService = {
	async getScheduleAsync({ date }) {
		receivedDate = date;

		return {
			status: "no_lessons",
			date,
			selectionType: "teacher",
			selectionValue: "Тестовый преподаватель",
			lessons: [],
		};
	},
};

const handler = createScheduleActionHandler({
	scheduleService,
});

const taskButtons = [
	["Сегодня", 25, 0, "2026-11-25"],
	["Завтра", 26, 1, "2026-11-26"],
];

for (const [text, value, index, expectedDate] of taskButtons) {
	test(`Кнопка «${text}» на вчерашней клавиатуре после полуночи открывает расписание на ${value} ноября`, async (t) => {
		t.mock.timers.enable({
			apis: ["Date"],
			now: new Date("2026-11-24T20:59:59Z"),
		});
		receivedDate = undefined;
		let answered = false;

		const rows = createScheduleNavigationRows({ selectedDate: "2026-11-24" });

		const button = rows[0][index];

		t.mock.timers.tick(1000);

		const match = /^schedule:(.*)$/.exec(button.payload);

		const ctx = {
			chatId: 123,
			match,
			async answerOnCallback() {
				answered = true;
			},
		};

		await handler(ctx);

		assert.equal(receivedDate, expectedDate);
		assert.equal(answered, true);
	});
}

test("Кнопка календаря «25 ноября» после полуночи по-прежнему открывает 25 ноября", async (t) => {
	t.mock.timers.enable({
		apis: ["Date"],
		now: new Date("2026-11-24T20:59:59Z"),
	});

	receivedDate = undefined;
	let answered = false;
	const selectedDate = "2026-11-25";

	const rows = createScheduleWeekKeyboard({
		anchorDate: selectedDate,
		selectedDate,
	});

	t.mock.timers.tick(1000);

	const button = rows[0].payload.buttons[0][2];
	assert.ok(button.type === "callback", "Ожидалась callback-кнопка календаря");
	assert.equal(button.payload, "schedule:2026-11-25");

	const match = /^schedule:(.*)$/.exec(button.payload);

	const ctx = {
		chatId: 123,
		match,

		async answerOnCallback() {
			answered = true;
		},
	};

	await handler(ctx);

	assert.equal(receivedDate, "2026-11-25");
	assert.equal(answered, true);
});

const afterbutton = [
	[
		"За секунду до московской полуночи текущая дата — 24 ноября",
		new Date("2026-11-24T20:59:59Z"),
		"2026-11-24",
	],
	[
		"Ровно в полночь по Москве текущая дата меняется на 25 ноября",
		new Date("2026-11-24T21:00:00Z"),
		"2026-11-25",
	],
];

for (const [text, date, expectedDate] of afterbutton) {
	test(text.toString(), async (t) => {
		t.mock.timers.enable({
			apis: ["Date"],
			now: new Date(date),
		});

		receivedDate = undefined;
		let answered = false;

		const rows = createScheduleNavigationRows({ selectedDate: "2026-11-24" });

		const button = rows[0][0];
		const match = /^schedule:(.*)$/.exec(button.payload);

		const ctx = {
			chatId: 123,
			match,
			async answerOnCallback() {
				answered = true;
			},
		};

		await handler(ctx);

		assert.equal(receivedDate, expectedDate);
		assert.equal(answered, true);
	});
}

test(`Кнопка 2026-10-26 выбирает дату 2026-10-26`, async () => {
	receivedDate = undefined;
	let answered = false;

	const ctx = {
		chatId: 123,
		match: [`schedule:2026-10-26`, "2026-10-26"],
		async answerOnCallback() {
			answered = true;
		},
	};

	await handler(ctx);

	assert.equal(receivedDate, "2026-10-26");
	assert.equal(answered, true);
});

const invalidValues = [
	"2026-02-30",
	"2026-13-01",
	"2394192",
	"abc",
	"",
	undefined,
];

for (const value of invalidValues) {
	test(`Некорректная дата ${JSON.stringify(value)} отклоняется без запроса расписания`, async () => {
		let serviceCalled = false;
		let callbackResponse;

		const handler = createScheduleActionHandler({
			scheduleService: {
				async getScheduleAsync() {
					serviceCalled = true;
				},
			},
		});

		const ctx = {
			chatId: 123,
			match: [`schedule:${value}`, value],
			async answerOnCallback(response) {
				callbackResponse = response;
			},
		};

		await handler(ctx);

		assert.equal(serviceCalled, false);

		assert.deepEqual(callbackResponse, { notification: "Некорректная дата" });
	});
}
