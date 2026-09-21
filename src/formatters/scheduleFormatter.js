function formatDate(date) {
	const value = new Date(`${date}T00:00:00Z`);

	return new Intl.DateTimeFormat("ru-RU", {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	}).format(value);
}

function formatLesson(lesson) {
	const lines = [
		`${lesson.lessonNumber} пара • **${lesson.startTime}–${lesson.endTime}**`,
		[lesson.subject ? `**${lesson.subject}**` : null, lesson.lessonType]
			.filter(Boolean)
			.join(" • "),
		`**Аудитория:** ${lesson.auditoryName || "не указана"}`,
		`**Преподаватель:** ${lesson.teacherName || "не указан"}`,
		`Группа: ${lesson.groupName || "не указана"}`,
	];

	if (lesson.subgroup > 0) {
		lines.push(`Подгруппа: ${lesson.subgroup}`);
	}

	return lines.join("\n");
}

export function formatSchedule(result) {
	if (result.status === "not_selected") {
		return (
			"Сначала выберите группу или преподавателя:\n" +
			"/set_group <группа>\n" +
			"/set_teacher <преподаватель>"
		);
	}

	if (result.status === "selection_unavailable") {
		return [
			formatSelection(result),
			"",
			"Этот вариант больше не найден в справочнике расписания.",
			"Выберите группу или преподавателя заново.",
		].join("\n");
	}

	if (result.status === "no_lessons") {
		return [
			`Расписание на ${formatDate(result.date)}`,
			formatSelection(result),
			"",
			"Занятий нет.",
		].join("\n");
	}

	if (result.status !== "success") {
		throw new Error(`Неизвестный статус расписания: ${result.status}`);
	}

	const selection = formatSelection(result);

	const lessons = result.lessons.map(formatLesson).join("\n\n");

	return [
		`Расписание на ${formatDate(result.date)}`,
		selection,
		"",
		lessons,
	].join("\n");
}

function formatSelection(result) {
	return result.selectionType === "group"
		? `🎓 **Группа:** ${result.selectionValue}`
		: `👨‍🏫 **Преподаватель:** ${result.selectionValue}`;
}
