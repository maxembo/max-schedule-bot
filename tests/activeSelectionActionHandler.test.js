import test from "node:test";
import assert from "node:assert/strict";
import { UserSelectionType } from "../src/userSelectionType.js";
import { createSelectionKeyboard } from "../src/selection/selectionKeyboard.js";
import { ScheduleService } from "../src/services/ScheduleService.js";
import { createActiveSelectionActionHandler } from "../src/handlers/actions/activeSelectionActionHandler.js";

test("При переключении с группы на преподавателя сохраняется открытая дата, а текст и кнопки соответствуют выбору преподавателя", async () => {
	/** @type {{ response?: { message?: { text: string, attachments:ReturnType<typeof createSelectionKeyboard> }, notification?: string } }} */
	const captured = {};

	let activeType = UserSelectionType.GROUP;
	let result;

	const userRepository = {
		async getSelections() {
			return {
				activeType,
				groupName: "ИС-21",
				teacherName: "Test T.T.",
			};
		},
		async setActiveSelection(chatId, newType) {
			activeType = newType;
			return this.getSelections();
		},
	};

	const scheduleRepository = {
		async isValidGroupAsync() {
			return true;
		},
		async isValidTeacherAsync() {
			return true;
		},
		async getScheduleByGroupAsync() {
			return [];
		},
		async getScheduleByTeacherAsync(teacher) {
			result = teacher;
			return [];
		},
	};

	const scheduleService = new ScheduleService({
		userRepository,
		scheduleRepository,
	});

	const schedule = await scheduleService.getScheduleAsync({
		chatId: 123,
		date: "2026-11-26",
	});

	const rows = createSelectionKeyboard(schedule.selections, "2026-11-26");

	const button = rows[0].payload.buttons[4][0];
	assert.ok(button.type === "callback", "Ожидалась callback-кнопка выбора");

	const match = /^activate:(group|teacher)(?::(\d{4}-\d{2}-\d{2}))?$/.exec(
		button.payload,
	);

	const ctx = {
		chatId: 123,
		match,
		async answerOnCallback(response) {
			captured.response = response;
		},
	};

	const handler = createActiveSelectionActionHandler({
		userRepository,
		scheduleService,
	});

	await handler(ctx);

	assert.equal(button.payload, "activate:teacher:2026-11-26");
	assert.equal(activeType, UserSelectionType.TEACHER);

	assert.deepEqual(result, { date: "2026-11-26", teacherName: "Test T.T." });

	const message = captured.response?.message;
	assert.ok(message, "Ожидалось сообщение с расписанием");
	assert.ok(message.text.includes("Test T.T."));

	const buttons = message.attachments[0].payload.buttons.flat();

	assert.ok(
		buttons.some(
			(button) =>
				button.type === "callback" &&
				button.payload === "activate:group:2026-11-26",
		),
		"Ожидалась кнопка переключения на группу с сохранённой датой",
	);
});
