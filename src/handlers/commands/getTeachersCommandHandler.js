import { createSelectionResultsKeyboard } from "../../selection/selectionKeyboard.js";

export function createGetTeachersCommandHandler({ scheduleRepository }) {
	return async function getTeachersCommandHandler(ctx) {
		const search = ctx.match?.[1]?.replace(/\s+/g, " ").trim() ?? "";
		const page = 1;

		const result = await scheduleRepository.getTeachersAsync({
			search,
			page,
			pageSize: 10,
		});

		if (result.items.length === 0) {
			await ctx.reply("Преподаватели не найдены");
			return;
		}

		const hasPagination = page > 1 || result.hasNext;

		const text = [
			`Преподаватели по запросу «${search || "все"}»`,
			hasPagination ? `Страница ${page}` : null,
		]
			.filter((line) => line !== null)
			.join("\n");

		const attachments = createSelectionResultsKeyboard({
			type: "teacher",
			items: result.items,
			page,
			search,
			hasNext: result.hasNext,
		});

		await ctx.reply(text, {
			attachments,
		});
	};
}
