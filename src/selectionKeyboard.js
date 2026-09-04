import { Keyboard } from "@maxhub/max-bot-api";
import { createPagePayload, createSelectionPayload } from "./pagePayload.js";

function createSelectionModePayload(selection) {
	return `choose:${selection}`;
}

export function createSelectionKeyboard() {
	const groupButton = Keyboard.button.callback(
		"🎓 Выбрать группу",
		createSelectionModePayload("group"),
	);

	const teacherButton = Keyboard.button.callback(
		"👨‍🏫 Выбрать преподавателя",
		createSelectionModePayload("teacher"),
	);

	return [Keyboard.inlineKeyboard([[groupButton, teacherButton]])];
}

export function createSelectionResultsKeyboard({
	type,
	items,
	page,
	search,
	hasNext,
}) {
	const configurations = {
		group: {
			pageType: "groups",
			getLabel: (item) => item.GroupName,
		},
		teacher: {
			pageType: "teachers",
			getLabel: (item) => item.Name,
		},
	};

	const configuration = configurations[type];

	if (!configuration) {
		return [];
	}

	const rows = items.map((item) => [
		Keyboard.button.callback(
			configuration.getLabel(item),
			createSelectionPayload(type, item.Id),
		),
	]);

	const paginationButtons = [];

	if (page > 1) {
		paginationButtons.push(
			Keyboard.button.callback(
				"⬅️ Назад",
				createPagePayload(configuration.pageType, page - 1, search),
			),
		);
	}

	if (hasNext) {
		paginationButtons.push(
			Keyboard.button.callback(
				"Далее ➡️",
				createPagePayload(configuration.pageType, page + 1, search),
			),
		);
	}

	if (paginationButtons.length > 0) {
		rows.push(paginationButtons);
	}

	if (rows.length === 0) {
		return [];
	}

	return [Keyboard.inlineKeyboard(rows)];
}
