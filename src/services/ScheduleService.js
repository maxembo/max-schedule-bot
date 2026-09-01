import { UserSelectionType } from "../userSelectionType.js";

export class ScheduleService {
	#userRepository;
	#scheduleRepository;

	constructor({ userRepository, scheduleRepository }) {
		this.#userRepository = userRepository;
		this.#scheduleRepository = scheduleRepository;
	}

	async getScheduleAsync({ chatId, date }) {
		const selection = await this.#userRepository.getCurrentSelection(chatId);
		if (!selection?.searchValue) {
			return { status: "not_selected", date };
		}
		let lessons;
		let selectionType;

		switch (selection.currentStatus) {
			case UserSelectionType.GROUP:
				selectionType = "group";
				lessons = await this.#scheduleRepository.getScheduleByGroupAsync({
					date,
					groupName: selection.searchValue,
				});
				break;
			case UserSelectionType.TEACHER:
				selectionType = "teacher";
				lessons = await this.#scheduleRepository.getScheduleByTeacherAsync({
					date,
					teacherName: selection.searchValue,
				});
				break;
			default:
				return { status: "not_selected", date };
		}
		return {
			status: lessons.length === 0 ? "no_lessons" : "success",
			date,
			selectionType,
			selectionValue: selection.searchValue,
			lessons,
		};
	}
}
