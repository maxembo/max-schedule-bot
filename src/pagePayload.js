import { Keyboard } from "@maxhub/max-bot-api";

export function createSelectionPayload(type, id) {
	return `select:${type}:${id}`;
}

export function createPagePayload(type, page, search) {
	return `${type}:${page}:${encodeURIComponent(search)}`;
}

export function createPaginationKeyboard({ type, page, search, hasNext }) {
	const buttons = [];

	if (page > 1) {
		buttons.push(
			Keyboard.button.callback(
				"⬅️ Назад",
				createPagePayload(type, page - 1, search),
			),
		);
	}

	if (hasNext) {
		buttons.push(
			Keyboard.button.callback(
				"Далее ➡️",
				createPagePayload(type, page + 1, search),
			),
		);
	}

	if (buttons.length === 0) {
		return [];
	}

	return [Keyboard.inlineKeyboard([buttons])];
}
