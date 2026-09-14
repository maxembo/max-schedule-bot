import { MoveLeftIcon, MoveRightIcon } from "lucide-react";
import { useState } from "react";
import type { Lesson } from "./types";

type Props = {
	schedule: Lesson[][];
	isLoading: boolean;
	error: string | null;
};
function ScheduleView({ schedule, isLoading, error }: Props) {
	const [dayIndex, setDayIndex] = useState(0);

	const dayLessons = schedule[dayIndex] ?? [];
	const date = dayLessons[0]?.Date;

	if (isLoading) {
		return (
			<p className="mt-4 text-sm text-slate-400">Загрузка расписания...</p>
		);
	}

	if (error) {
		return <p className="text-red-500">{error}</p>;
	}

	if (!Array.isArray(schedule) || schedule.length === 0) {
		return <p className="mt-4 text-sm text-slate-400">Занятия не найдены</p>;
	}
	return (
		<div className="mt-4 space-y-4">
			<section key={date ?? dayIndex}>
				<div className="flex items-center justify-between">
					<button
						type="button"
						disabled={dayIndex === 0}
						onClick={() => setDayIndex((current) => current - 1)}
					>
						<MoveLeftIcon />
					</button>

					<h2>{date}</h2>

					<button
						type="button"
						disabled={dayIndex === schedule.length - 1}
						onClick={() => setDayIndex((current) => current + 1)}
					>
						<MoveRightIcon />
					</button>
				</div>

				<div className="space-y-2">
					{dayLessons.map((lesson, lessonIndex) => (
						<article
							key={`${lesson.Date}-${lesson.Time}-${lesson.Subject}-${lessonIndex}`}
							className="rounded-xl bg-slate-800 p-3 text-left"
						>
							<p className="text-sm font-semibold text-blue-400">
								{lesson.TimeStart}–{lesson.TimeEnd}
							</p>

							<p className="mt-1 text-sm font-medium text-white">
								{lesson.Subject}
							</p>

							{lesson.Type?.trim() && (
								<p className="mt-1 text-xs text-slate-400">
									Вид занятия: {lesson.Type.toLowerCase()}
								</p>
							)}

							<p className="text-xs text-slate-300">
								Преподаватель: {lesson.Teacher}
							</p>

							<p className="text-xs text-slate-300">
								Аудитория: {lesson.Auditory}
							</p>

							{lesson.Groups?.length > 0 && (
								<p className="text-xs text-slate-300">
									Группы:{" "}
									{lesson.Groups.map((group) => group.trim()).join(", ")}
								</p>
							)}

							{lesson.Subgroup !== 0 && (
								<p className="text-xs text-slate-300">
									Подгруппа: {lesson.Subgroup}
								</p>
							)}
						</article>
					))}
				</div>
			</section>
		</div>
	);
}

export default ScheduleView;
