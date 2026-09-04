import { createSelectionResultsKeyboard } from "../selectionKeyboard.js";

export function createGetGroupsHandler({ scheduleRepository }) {
	return async function getGroupsHandler(ctx) {
		const search = ctx.match?.[1]?.replace(/\s+/g, " ").trim() ?? "";

		const page = 1;

		const result = await scheduleRepository.getGroupsAsync({
			search,
			page,
			pageSize: 10,
		});

		if (result.items.length === 0) {
			await ctx.reply("Группы не найдены");
			return;
		}

		const groupNames = result.items
			.map((group) => `• ${group.GroupName}`)
			.join("\n");

		const hasPagination = page > 1 || result.hasNext;

		const text = [
			`Группы по запросу «${search || "все"}»`,
			hasPagination ? `Страница ${page}` : null,
			"",
			groupNames,
		]
			.filter((line) => line !== null)
			.join("\n");

		const attachments = createSelectionResultsKeyboard({
			type: "group",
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
