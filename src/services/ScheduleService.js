import { UserSelectionType } from "../userSelectionType.js";

export class ScheduleService {
	#userRepository;
	#scheduleRepository;

	constructor({ userRepository, scheduleRepository }) {
		this.#userRepository = userRepository;
		this.#scheduleRepository = scheduleRepository;
	}

	async getScheduleAsync({ chatId, date }) {
		const selections = await this.#userRepository.getSelections(chatId);

		let lessons;
		let selectionType;
		let selectionValue;

		switch (selections?.activeType) {
			case UserSelectionType.GROUP: {
				selectionType = "group";

				selectionValue = selections.groupName;
				if (!selectionValue) {
					return { status: "not_selected", date, selections };
				}

				const isAvailable =
					await this.#scheduleRepository.isValidGroupAsync(selectionValue);
				if (!isAvailable) {
					return {
						status: "selection_unavailable",
						date,
						selections,
						selectionType,
						selectionValue,
					};
				}

				lessons = await this.#scheduleRepository.getScheduleByGroupAsync({
					date,
					groupName: selectionValue,
				});
				break;
			}
			case UserSelectionType.TEACHER: {
				selectionType = "teacher";

				selectionValue = selections.teacherName;
				if (!selectionValue) {
					return { status: "not_selected", date, selections };
				}

				const isAvailable =
					await this.#scheduleRepository.isValidTeacherAsync(selectionValue);
				if (!isAvailable) {
					return {
						status: "selection_unavailable",
						date,
						selections,
						selectionType,
						selectionValue,
					};
				}

				lessons = await this.#scheduleRepository.getScheduleByTeacherAsync({
					date,
					teacherName: selectionValue,
				});
				break;
			}
			default:
				return { status: "not_selected", date, selections };
		}
		return {
			status: lessons.length === 0 ? "no_lessons" : "success",
			date,
			selections,
			selectionType,
			selectionValue,
			lessons,
		};
	}
}
