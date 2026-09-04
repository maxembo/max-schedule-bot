import { Keyboard } from "@maxhub/max-bot-api";
import {
	getScheduleDate,
	getScheduleWeek,
	shiftScheduleDate,
} from "./scheduleDate.js";

export function createSchedulePayload(type, date) {
	return `${type}:${date}`;
}

function createWeekPayload(anchorDate, selectedDate) {
	return `week:${anchorDate}:${selectedDate}`;
}

export function createScheduleNavigationKeyboard({ selectedDate }) {
	const today = getScheduleDate();
	const tomorrow = shiftScheduleDate(today, 1);

	const todayButton = Keyboard.button.callback(
		"Сегодня",
		createSchedulePayload("schedule", today),
	);

	const tomorrowButton = Keyboard.button.callback(
		"Завтра",
		createSchedulePayload("schedule", tomorrow),
	);

	const selectedDateButton = Keyboard.button.callback(
		"Выбрать дату",
		createWeekPayload(selectedDate, selectedDate),
	);

	return [
		Keyboard.inlineKeyboard([
			[todayButton, tomorrowButton],
			[selectedDateButton],
			[Keyboard.button.callback("🏠 Главное меню", "menu:home")],
		]),
	];
}

export function createScheduleWeekKeyboard({ anchorDate, selectedDate }) {
	const week = getScheduleWeek(anchorDate);
	if (!week) {
		return [];
	}

	const dateButtons = week.map((date) =>
		Keyboard.button.callback(
			formatDateButton(date, selectedDate),
			createSchedulePayload("schedule", date),
		),
	);

	const firstRow = dateButtons.slice(0, 3);
	const secondRow = dateButtons.slice(3, 5);
	const thirdRow = dateButtons.slice(5);

	const monday = week[0];
	const previousWeek = shiftScheduleDate(monday, -7);
	const nextWeek = shiftScheduleDate(monday, 7);

	const weekNavigationRow = [
		Keyboard.button.callback(
			"⬅️ Неделя",
			createWeekPayload(previousWeek, selectedDate),
		),
		Keyboard.button.callback(
			"Неделя ➡️",
			createWeekPayload(nextWeek, selectedDate),
		),
	];

	return [
		Keyboard.inlineKeyboard([
			firstRow,
			secondRow,
			thirdRow,
			weekNavigationRow,
			[Keyboard.button.callback("🏠 Главное меню", "menu:home")],
		]),
	];
}

function formatDateButton(date, selectedDate) {
	const value = new Date(`${date}T00:00:00Z`);

	const label = new Intl.DateTimeFormat("ru-RU", {
		weekday: "short",
		day: "2-digit",
		month: "2-digit",
		timeZone: "UTC",
	})
		.format(value)
		.replace(",", "");

	return date === selectedDate ? `✅ ${label}` : label;
}
