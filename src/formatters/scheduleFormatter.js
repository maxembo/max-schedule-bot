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
		`${lesson.lessonNumber} пара · ${lesson.startTime}–${lesson.endTime}`,
		[lesson.subject, lesson.lessonType].filter(Boolean).join(" · "),
		`Аудитория: ${lesson.auditoryName || "не указана"}`,
		`Преподаватель: ${lesson.teacherName || "не указан"}`,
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

	if (result.status === "no_lessons") {
		return `На ${formatDate(result.date)} занятий нет`;
	}

	if (result.status !== "success") {
		throw new Error(`Неизвестный статус расписания: ${result.status}`);
	}

	const selection =
		result.selectionType === "group"
			? `Группа: ${result.selectionValue}`
			: `Преподаватель: ${result.selectionValue}`;

	const lessons = result.lessons.map(formatLesson).join("\n\n");

	return [
		`Расписание на ${formatDate(result.date)}`,
		selection,
		"",
		lessons,
	].join("\n");
}
