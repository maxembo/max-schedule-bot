import test from "node:test";
import assert from "node:assert/strict";
import { ScheduleRepository } from "../src/repositories/ScheduleRepository.js";

const createGroups = (count) => {
	return Array.from({ length: count }, (_, index) => ({
		Id: index + 1,
		GroupName: `ИС-${index + 1}`,
	}));
};

test("При 20 записях и размере страницы 20 первая страница возвращает hasNext: false", async () => {
	const groups = createGroups(20);

	const pool = {
		async query() {
			return { rows: groups };
		},
	};
	const scheduleRepository = new ScheduleRepository(pool);

	const result = await scheduleRepository.getGroupsAsync({
		page: 1,
		pageSize: 20,
	});

	assert.equal(result.items.length, 20);
	assert.equal(result.hasNext, false);
});

test("При 21 записи и размере страницы 20 первая страница возвращает 20 записей и hasNext: true", async () => {
	const groups = createGroups(21);

	const page = 1;
	const pageSize = 20;

	const pool = {
		async query(_sql, [, offset, limit]) {
			return { rows: groups.slice(offset, offset + limit) };
		},
	};

	const scheduleRepository = new ScheduleRepository(pool);

	const resultWithFirstPage = await scheduleRepository.getGroupsAsync({
		page,
		pageSize,
	});

	const resultWithSecondPage = await scheduleRepository.getGroupsAsync({
		page: 2,
		pageSize,
	});

	assert.equal(resultWithFirstPage.items.length, pageSize);
	assert.equal(resultWithFirstPage.hasNext, true);

	assert.equal(resultWithSecondPage.items.length, 1);
	assert.equal(resultWithSecondPage.hasNext, false);
});
