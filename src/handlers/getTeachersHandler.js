import { createPaginationKeyboard } from "../pagePayload.js";

export function createGetTeachersHandler({ scheduleRepository }) {
	return async function getTeachersHandler(ctx) {
		const search = ctx.match?.[1]?.replace(/\s+/g, " ").trim() ?? "";
		const page = 1;

		const teachers = await scheduleRepository.getTeachersAsync({
			search,
			page,
			pageSize: 20,
		});

		if (teachers.items.length === 0) {
			await ctx.reply("Преподаватели не найдены");
			return;
		}

		const teacherNames = teachers.items
			.map((teacher) => `• ${teacher.Name}`)
			.join("\n");

		const hasPagination = page > 1 || teachers.hasNext;

		const text = [
			`Преподаватели по запросу «${search || "все"}»`,
			hasPagination ? `Страница ${page}` : null,
			"",
			teacherNames,
		]
			.filter((line) => line !== null)
			.join("\n");

		const attachments = createPaginationKeyboard({
			type: "teachers",
			page,
			search,
			hasNext: teachers.hasNext,
		});

		await ctx.reply(text, {
			attachments,
		});
	};
}
