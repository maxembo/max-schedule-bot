import test from "node:test";
import assert from "node:assert/strict";
import { ScheduleService } from "../src/services/ScheduleService.js";
import { UserSelectionType } from "../src/userSelectionType.js";

test("Если пользователь ещё не выбрал группу или преподавателя, сервис возвращает not_selected", async () => {
	let chatId;
	const scheduleService = new ScheduleService({
		userRepository: {
			async getSelections() {
				return null;
			},
		},
		scheduleRepository: {},
	});

	const result = await scheduleService.getScheduleAsync({
		chatId,
		date: "2026-11-26",
	});

	assert.equal(result.status, "not_selected");
});

test("Если выбранная группа исчезла из справочника, сервис возвращает selection_unavailable", async () => {
	const scheduleService = new ScheduleService({
		userRepository: {
			async getSelections() {
				return {
					activeType: UserSelectionType.GROUP,
					groupName: "ИС-21",
				};
			},
		},
		scheduleRepository: {
			async isValidGroupAsync() {
				return false;
			},
		},
	});

	const result = await scheduleService.getScheduleAsync({
		chatId: 123,
		date: "2026-11-26",
	});

	assert.equal(result.status, "selection_unavailable");
});

test("Если группа есть в справочнике, но на выбранный день пар нет, сервис возвращает no_lessons", async () => {
	const scheduleService = new ScheduleService({
		userRepository: {
			async getSelections() {
				return {
					activeType: UserSelectionType.GROUP,
					groupName: "ИС-21",
				};
			},
		},
		scheduleRepository: {
			async isValidGroupAsync() {
				return true;
			},
			async getScheduleByGroupAsync() {
				return [];
			},
		},
	});

	const result = await scheduleService.getScheduleAsync({
		chatId: 123,
		date: "2026-11-26",
	});

	assert.equal(result.status, "no_lessons");
});
