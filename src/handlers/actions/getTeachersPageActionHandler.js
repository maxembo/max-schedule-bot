import { createSelectionResultsKeyboard } from "../../selection/selectionKeyboard.js";

export function createGetTeachersPageActionHandler({ scheduleRepository }) {
	return async function getTeachersPageActionHandler(ctx) {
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

		const result = await scheduleRepository.getTeachersAsync({
			search,
			page,
			pageSize: 10,
		});

		if (result.items.length === 0) {
			await ctx.answerOnCallback({
				notification: "На этой странице нет преподавателей",
			});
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

		await ctx.answerOnCallback({
			message: {
				text,
				attachments,
			},
		});
	};
}
