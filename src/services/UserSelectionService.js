export class UserSelectionService {
	#userRepository;
	#scheduleRepository;

	constructor({ userRepository, scheduleRepository }) {
		this.#userRepository = userRepository;
		this.#scheduleRepository = scheduleRepository;
	}

	async setGroupAsync({ chatId, groupName }) {
		const normalizedName = groupName?.replace(/\s+/g, " ").trim();
		if (!normalizedName) {
			return null;
		}

		const isValid =
			await this.#scheduleRepository.isValidGroupAsync(normalizedName);
		if (!isValid) {
			return null;
		}

		await this.#userRepository.setGroup(chatId, normalizedName);
		return normalizedName;
	}

	async setTeacherAsync({ chatId, teacherName }) {
		const normalizedName = teacherName?.replace(/\s+/g, " ").trim();
		if (!normalizedName) {
			return null;
		}

		const isValid =
			await this.#scheduleRepository.isValidTeacherAsync(normalizedName);
		if (!isValid) {
			return null;
		}

		await this.#userRepository.setTeacher(chatId, normalizedName);
		return normalizedName;
	}

	async setGroupByIdAsync({ chatId, groupId }) {
		const group = await this.#scheduleRepository.getGroupByIdAsync(groupId);
		if (!group) {
			return null;
		}

		await this.#userRepository.setGroup(chatId, group.GroupName);
		return group.GroupName;
	}

	async setTeacherByIdAsync({ chatId, teacherId }) {
		const teacher =
			await this.#scheduleRepository.getTeacherByIdAsync(teacherId);
		if (!teacher) {
			return null;
		}

		await this.#userRepository.setTeacher(chatId, teacher.Name);
		return teacher.Name;
	}
}
