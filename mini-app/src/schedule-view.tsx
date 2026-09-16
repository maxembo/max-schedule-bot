import { LoaderCircle, MoveLeftIcon, MoveRightIcon } from "lucide-react";
import { useState } from "react";
import type { Lesson } from "./types";

type Props = {
	schedule: Lesson[][];
	isLoading: boolean;
	error: string | null;
};

const lessonTypeLabels: Record<string, string> = {
	"лек.": "Лекция",
	"лаб.": "Лабораторная работа",
	"пр.": "Практика",
};

function getLessonTypeLabel(type: string) {
	const normalizedType = type.trim().toLowerCase();

	return lessonTypeLabels[normalizedType] ?? normalizedType;
}

function getWeekday(date: string) {
	const [day, month, year] = date.split(".").map(Number);
	const parsedDate = new Date(year, month - 1, day);

	return new Intl.DateTimeFormat("ru-RU", {
		weekday: "long",
	}).format(parsedDate);
}
function ScheduleView({ schedule, isLoading, error }: Props) {
	const [dayIndex, setDayIndex] = useState(0);

	const dayLessons = schedule[dayIndex] ?? [];
	const date = dayLessons[0]?.Date;

	const weekday = date ? getWeekday(date) : null;

	if (isLoading) {
		return (
			<div
				role="status"
				className="flex items-center justify-center py-8 text-blue-400"
			>
				<LoaderCircle aria-hidden="true" className="h-6 w-6 animate-spin" />
				<span className="sr-only">Загрузка расписания</span>
			</div>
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
				<div className="sticky top-0 z-10 flex items-center justify-between bg-slate-950 py-3">
					<button
						type="button"
						aria-label="Предыдущий день"
						disabled={dayIndex === 0}
						onClick={() => setDayIndex((current) => Math.max(0, current - 1))}
						className="flex rounded-lg bg-slate-800 p-2 transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-30"
					>
						<MoveLeftIcon size={20} />
					</button>

					<h2 className="text-center">
						<span className="block text-base font-semibold capitalize">
							{weekday}
						</span>
						<span className="block text-base text-slate-400">{date}</span>
					</h2>

					<button
						type="button"
						aria-label="Следующий день"
						disabled={dayIndex + 1 >= schedule.length}
						onClick={() => setDayIndex((current) => current + 1)}
						className="flex rounded-lg bg-slate-800 p-2 transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-30"
					>
						<MoveRightIcon size={20} />
					</button>
				</div>

				<div className="space-y-2">
					{dayLessons.map((lesson, lessonIndex) => {
						const details = [
							lesson.Groups?.length
								? `Группы: ${lesson.Groups.map((group) => group.trim()).join(", ")}`
								: null,
							lesson.Subgroup !== 0 ? `Подгруппа: ${lesson.Subgroup}` : null,
						].filter(Boolean);

						return (
							<article
								key={`${lesson.Date}-${lesson.Time}-${lesson.Subject}-${lessonIndex}`}
								className="rounded-xl bg-slate-800 p-3 text-left"
							>
								<p className="text-base font-semibold text-blue-400">
									{lesson.TimeStart}–{lesson.TimeEnd}
								</p>

								<p className="mt-1 text-lg font-semibold text-white">
									{lesson.Subject}
								</p>

								{lesson.Type?.trim() && (
									<span className="mt-2 inline-block rounded-md bg-slate-700 px-2 py-1 text-xs font-medium text-slate-200">
										{getLessonTypeLabel(lesson.Type)}
									</span>
								)}

								<div className="mt-3 space-y-1 text-base">
									<p>
										<span className="text-slate-400">Преподаватель: </span>
										<span className="font-medium text-white">
											{lesson.Teacher}
										</span>
									</p>

									<p>
										<span className="text-slate-400">Аудитория: </span>
										<span className="font-medium text-white">
											{lesson.Auditory}
										</span>
									</p>
								</div>

								{details.length > 0 && (
									<p className="mt-2 text-sm text-slate-300">
										{details.join(" • ")}
									</p>
								)}
							</article>
						);
					})}
				</div>
			</section>
		</div>
	);
}

export default ScheduleView;
