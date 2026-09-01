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
