export function getScheduleDate({
	now = new Date(),
	daysOffset = 0,
	timeZone = "Europe/Moscow",
} = {}) {
	const parts = new Intl.DateTimeFormat("en-US", {
		timeZone,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
	}).formatToParts(now);

	const getPart = (type) =>
		Number(parts.find((part) => part.type === type)?.value);

	const date = new Date(
		Date.UTC(
			getPart("year"),
			getPart("month") - 1,
			getPart("day") + daysOffset,
		),
	);

	return date.toISOString().slice(0, 10);
}

export function parseScheduleDate(value) {
	if (typeof value !== "string") {
		return null;
	}

	const normalizedValue = value.trim();
	const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(normalizedValue);
	if (!match) {
		return null;
	}

	const day = Number(match[1]);
	const month = Number(match[2]);
	const year = Number(match[3]);

	const date = new Date(Date.UTC(year, month - 1, day));

	if (
		date.getUTCFullYear() !== year ||
		date.getUTCMonth() !== month - 1 ||
		date.getUTCDate() !== day
	) {
		return null;
	}

	return date.toISOString().slice(0, 10);
}

export function parseIsoScheduleDate(value) {
	if (typeof value !== "string") {
		return null;
	}

	const normalizedValue = value.trim();
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(normalizedValue);
	if (!match) {
		return null;
	}

	const year = Number(match[1]);
	const month = Number(match[2]);
	const day = Number(match[3]);

	const date = new Date(Date.UTC(year, month - 1, day));

	if (
		date.getUTCFullYear() !== year ||
		date.getUTCMonth() !== month - 1 ||
		date.getUTCDate() !== day
	) {
		return null;
	}

	return date.toISOString().slice(0, 10);
}

export function shiftScheduleDate(date, dayOffset) {
	const isoDate = parseIsoScheduleDate(date);
	if (!isoDate) {
		return null;
	}
	const [year, month, day] = isoDate.split("-").map(Number);

	const shiftedDate = new Date(Date.UTC(year, month - 1, day + dayOffset));

	return shiftedDate.toISOString().slice(0, 10);
}

export function getScheduleWeek(date) {
	const isoDate = parseIsoScheduleDate(date);
	if (!isoDate) {
		return null;
	}

	const [year, month, day] = isoDate.split("-").map(Number);

	const dateWeek = new Date(Date.UTC(year, month - 1, day));
	const daysFromMonday = (dateWeek.getUTCDay() + 6) % 7;
	const monday = shiftScheduleDate(isoDate, -daysFromMonday);

	const days = [];
	for (let i = 0; i < 7; i++) {
		days.push(shiftScheduleDate(monday, i));
	}

	return days;
}
