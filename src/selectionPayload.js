export function createSelectionPayload(type, id) {
	return `select:${type}:${id}`;
}

export function createSelectionPagePayload(type, page, search) {
	return `${type}:${page}:${encodeURIComponent(search)}`;
}

export function createActivationPayload(selection, selectedDate) {
	return `activate:${selection}:${selectedDate}`;
}
