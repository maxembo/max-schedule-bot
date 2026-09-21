export function getErrorMessage(error: unknown): string {
	if (error instanceof TypeError) {
		return "Не удалось подключиться. Проверьте интернет-соединение.";
	}

	if (error instanceof Error) {
		return "Не удалось загрузить данные. Попробуйте позже.";
	}

	return "Произошла неизвестная ошибка. Попробуйте позже.";
}
