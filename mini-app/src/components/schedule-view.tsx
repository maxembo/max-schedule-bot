import { useState } from "react";
import type { Lesson } from "../types";
import { ScheduleDayNavigation } from "./schedule-day-navigation";
import { LessonCard } from "./lesson-card";
import { LoadingIndicator } from "./loading-indicator";

type Props = {
	schedule: Lesson[][];
	isLoading: boolean;
	error: string | null;
};

function ScheduleView({ schedule, isLoading, error }: Props) {
	const [selectedDayIndex, setSelectedDayIndex] = useState(0);

	const selectedDayLessons = schedule[selectedDayIndex] ?? [];

	const date = selectedDayLessons[0]?.Date;

	if (isLoading) {
		return <LoadingIndicator />;
	}

	if (error) {
		return <p className="text-red-500">{error}</p>;
	}

	if (!Array.isArray(schedule) || schedule.length === 0) {
		return <p className="mt-4 text-sm text-slate-400">Занятия не найдены</p>;
	}

	const handlePreviousDay = () => {
		setSelectedDayIndex((current) => Math.max(0, current - 1));
	};

	const handleNextDay = () => {
		setSelectedDayIndex((current) => current + 1);
	};

	return (
		<div className="mt-4 space-y-4">
			<section key={date ?? selectedDayIndex}>
				<ScheduleDayNavigation
					date={date}
					canGoToNextDay={selectedDayIndex + 1 < schedule.length}
					canGoToPreviousDay={selectedDayIndex > 0}
					onPreviousDay={handlePreviousDay}
					onNextDay={handleNextDay}
				/>
				<div className="space-y-2">
					{selectedDayLessons.map((lesson, lessonIndex) => (
						<LessonCard
							key={`${lesson.Date}-${lesson.Time}-${lesson.Subject}-${lessonIndex}`}
							lesson={lesson}
						/>
					))}
				</div>
			</section>
		</div>
	);
}

export default ScheduleView;
