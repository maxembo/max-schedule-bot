import { useEffect, useState } from "react";
import { getSchedule } from "../api/kis-api";
import type { Lesson, SearchType } from "../types";
import { getErrorMessage } from "../utils/get-error-message";

type Props = {
	type: SearchType | null;
	item: string | null;
};

export function useSchedule({ type, item }: Props) {
	const [schedule, setSchedule] = useState<Lesson[][]>([]);
	const [isScheduleLoading, setIsScheduleLoading] = useState(false);
	const [scheduleError, setScheduleError] = useState<string | null>(null);

	useEffect(() => {
		if (!type || !item || type === "auditory") {
			return;
		}

		const controller = new AbortController();

		const fetchSchedule = async () => {
			setSchedule([]);
			setIsScheduleLoading(true);
			setScheduleError(null);

			try {
				const data = await getSchedule(type, item, controller.signal);
				if (!controller.signal.aborted) {
					setSchedule(data);
				}
			} catch (error) {
				if (!controller.signal.aborted) {
					console.error("Ошибка загрузки расписания", error);
					setScheduleError(getErrorMessage(error));
				}
			} finally {
				if (!controller.signal.aborted) {
					setIsScheduleLoading(false);
				}
			}
		};

		fetchSchedule();
		return () => controller.abort();
	}, [type, item]);

	const clearSchedule = () => {
		setSchedule([]);
		setIsScheduleLoading(false);
		setScheduleError(null);
	};

	return {
		schedule,
		isScheduleLoading,
		scheduleError,
		clearSchedule,
	};
}
