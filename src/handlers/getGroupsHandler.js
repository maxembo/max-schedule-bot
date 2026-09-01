import { createPaginationKeyboard } from "../pagePayload.js";

export function createGetGroupsHandler({ scheduleRepository }) {
	return async function getGroupsHandler(ctx) {
		const search = ctx.match?.[1]?.replace(/\s+/g, " ").trim() ?? "";

		const page = 1;

		const groups = await scheduleRepository.getGroupsAsync({
			search,
			page,
			pageSize: 20,
		});

		if (groups.items.length === 0) {
			await ctx.reply("Группы не найдены");
			return;
		}

		const groupNames = groups.items
			.map((group) => `• ${group.GroupName}`)
			.join("\n");

		const hasPagination = page > 1 || groups.hasNext;

		const text = [
			`Группы по запросу «${search || "все"}»`,
			hasPagination ? `Страница ${page}` : null,
			"",
			groupNames,
		]
			.filter((line) => line !== null)
			.join("\n");

		const attachments = createPaginationKeyboard({
			type: "groups",
			page,
			search,
			hasNext: groups.hasNext,
		});

		await ctx.reply(text, {
			attachments,
		});
	};
}
