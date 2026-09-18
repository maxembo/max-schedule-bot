import type { Lesson } from "../types";

type Props = {
	lesson: Lesson;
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

export function LessonCard({ lesson }: Props) {
	const details = [
		lesson.Groups?.length
			? `Группы: ${lesson.Groups.map((group) => group.trim()).join(", ")}`
			: null,
		lesson.Subgroup !== 0 ? `Подгруппа: ${lesson.Subgroup}` : null,
	].filter(Boolean);

	return (
		<article className="rounded-xl bg-slate-800 p-3 text-left">
			<p className="text-base font-semibold text-blue-400">
				{lesson.TimeStart}–{lesson.TimeEnd}
			</p>

			<p className="mt-1 text-lg font-semibold text-white">{lesson.Subject}</p>

			{lesson.Type?.trim() && (
				<span className="mt-2 inline-block rounded-md bg-slate-700 px-2 py-1 text-xs font-medium text-slate-200">
					{getLessonTypeLabel(lesson.Type)}
				</span>
			)}

			<div className="mt-3 space-y-1 text-base">
				<p>
					<span className="text-slate-400">Преподаватель: </span>
					<span className="font-medium text-white">{lesson.Teacher}</span>
				</p>

				<p>
					<span className="text-slate-400">Аудитория: </span>
					<span className="font-medium text-white">{lesson.Auditory}</span>
				</p>
			</div>

			{details.length > 0 && (
				<p className="mt-2 text-sm text-slate-300">{details.join(" • ")}</p>
			)}
		</article>
	);
}
