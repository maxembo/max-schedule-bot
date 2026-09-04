import { createSelectionResultsKeyboard } from "../selectionKeyboard.js";

export function createGetGroupsPageHandler({ scheduleRepository }) {
	return async function getGroupsPageHandler(ctx) {
		const page = Number.parseInt(ctx.match?.[1], 10);

		if (!Number.isInteger(page) || page < 1) {
			await ctx.answerOnCallback({
				notification: "Некорректный номер страницы",
			});
			return;
		}

		let search;

		try {
			search = decodeURIComponent(ctx.match[2]);
		} catch {
			await ctx.answerOnCallback({
				notification: "Некорректный поисковый запрос",
			});
			return;
		}

		const result = await scheduleRepository.getGroupsAsync({
			search,
			page,
			pageSize: 10,
		});

		if (result.items.length === 0) {
			await ctx.answerOnCallback({
				notification: "На этой странице нет групп",
			});
			return;
		}

		const hasPagination = page > 1 || result.hasNext;

		const groupNames = result.items
			.map((group) => `• ${group.GroupName}`)
			.join("\n");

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

		await ctx.answerOnCallback({
			message: {
				text,
				attachments,
			},
		});
	};
}
