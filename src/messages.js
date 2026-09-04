import { UserSelectionType } from "./userSelectionType.js";

const greeting =
	"Привет! 👋 Добро пожаловать в бот расписания **Воронежского государственного лесотехнического университета имени Г. Ф. Морозова!**";
const scheduleCommands = [
	"📅 Получить расписание:",
	"`/today` — на сегодня",
	"`/tomorrow` — на завтра",
	"`/schedule 09.06.2026` — на выбранную дату",
].join("\n");

function formatCurrentSelection(selection) {
	if (!selection?.searchValue) {
		return "⚙️ Расписание пока не настроено.";
	}

	switch (selection.currentStatus) {
		case UserSelectionType.GROUP:
			return `🎓 Сейчас выбрана группа: ${selection.searchValue}`;
		case UserSelectionType.TEACHER:
			return `👨‍🏫 Сейчас выбран преподаватель: ${selection.searchValue}`;
		default:
			return "⚙️ Расписание пока не настроено.";
	}
}

export function createOnboardingMessage(selection) {
	return [
		greeting,
		"Я помогу узнать расписание занятий для вашей группы или преподавателя.",
		formatCurrentSelection(selection),
		"",
		"🎓 Расписание группы:",
		"`/get_groups ИВТ` — найти группу",
		"`/set_group ИВТ-101` — сохранить группу",
		"",
		"👨‍🏫 Расписание преподавателя:",
		"`/get_teachers Иванов` — найти преподавателя",
		"`/set_teacher Иванов И.И.` — сохранить преподавателя",
		"",
		scheduleCommands,
		"",
		"`/help` — повторно показать эту инструкцию",
	].join("\n");
}

export function createGroupSaveMessage(groupName) {
	return [`✅ Группа ${groupName} сохранена.`, "", scheduleCommands].join("\n");
}

export function createTeacherSaveMessage(teacherName) {
	return [
		`✅ Преподаватель ${teacherName} сохранен.`,
		"",
		scheduleCommands,
	].join("\n");
}
