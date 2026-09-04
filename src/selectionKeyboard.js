import { Keyboard } from "@maxhub/max-bot-api";
import { createPagePayload, createSelectionPayload } from "./pagePayload.js";
import { UserSelectionType } from "./userSelectionType.js";

function createSelectionModePayload(selection) {
	return `choose:${selection}`;
}

export function createSelectionKeyboard(selections) {
	const hasActiveSelection =
		(selections?.activeType === UserSelectionType.GROUP &&
			Boolean(selections.groupName)) ||
		(selections?.activeType === UserSelectionType.TEACHER &&
			Boolean(selections.teacherName));

	const groupButton = Keyboard.button.callback(
		"🎓 Выбрать группу",
		createSelectionModePayload("group"),
	);

	const teacherButton = Keyboard.button.callback(
		"👨‍🏫 Выбрать преподавателя",
		createSelectionModePayload("teacher"),
	);

	const rows = [[groupButton], [teacherButton]];

	if (
		selections?.groupName &&
		selections.activeType !== UserSelectionType.GROUP
	) {
		rows.push([
			Keyboard.button.callback("🔄 Переключиться на группу", "activate:group"),
		]);
	}

	if (
		selections?.teacherName &&
		selections.activeType !== UserSelectionType.TEACHER
	) {
		rows.push([
			Keyboard.button.callback(
				"🔄 Переключиться на преподавателя",
				"activate:teacher",
			),
		]);
	}

	if (hasActiveSelection) {
		rows.push([Keyboard.button.callback("📅 Расписание", "menu:schedule")]);
	}

	rows.push([Keyboard.button.callback("❓ Помощь", "menu:help")]);
	return [Keyboard.inlineKeyboard(rows)];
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

	rows.push([Keyboard.button.callback("🏠 Главное меню", "menu:home")]);

	return [Keyboard.inlineKeyboard(rows)];
}

export function createBackToMainKeyboard() {
	return [
		Keyboard.inlineKeyboard([
			[Keyboard.button.callback("🏠 Главное меню", "menu:home")],
		]),
	];
}
