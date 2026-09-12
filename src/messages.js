import { UserSelectionType } from "./userSelectionType.js";

const greeting =
	"Привет! 👋 Добро пожаловать в бот расписания **Воронежского государственного лесотехнического университета имени Г. Ф. Морозова!**";
const scheduleCommands = [
	"📅 Получить расписание:",
	"`/today` — на сегодня",
	"`/tomorrow` — на завтра",
	"`/schedule 09.06.2026` — на выбранную дату",
].join("\n");

function formatCurrentSelections(selections) {
	if (!selections?.groupName && !selections?.teacherName) {
		return "⚙️ Расписание пока не настроено.";
	}

	const groupMarker =
		selections.activeType === UserSelectionType.GROUP ? "✅" : "▫️";
	const teacherMarker =
		selections.activeType === UserSelectionType.TEACHER ? "✅" : "▫️";

	return [
		`${groupMarker} Группа: ${selections.groupName ?? "не выбрана"}`,
		`${teacherMarker} Преподаватель: ${selections.teacherName ?? "не выбран"}`,
	].join("\n");
}

export function createOnboardingMessage(selections) {
	return [
		greeting,
		"",
		formatCurrentSelections(selections),
		"",
		"Выберите действие с помощью кнопок ниже.",
	].join("\n");
}

export function createGroupSaveMessage(groupName) {
	return [
		`✅ Группа выбрана: ${groupName}`,
		"",
		"Выберите дату расписания:",
	].join("\n");
}

export function createTeacherSaveMessage(teacherName) {
	return [
		`✅ Преподаватель выбран: ${teacherName}`,
		"",
		"Выберите дату расписания:",
	].join("\n");
}

export function createHelpMessage() {
	return [
		"📖 **Команды бота**",
		"",
		"🏠 Основные команды:",
		"`/start` — открыть главное меню",
		"`/help` — показать эту справку",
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
	].join("\n");
}
