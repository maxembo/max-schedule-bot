import { MoveLeftIcon, MoveRightIcon } from "lucide-react";

type Props = {
	date: string;
	canGoToPreviousDay: boolean;
	canGoToNextDay: boolean;
	onPreviousDay: () => void;
	onNextDay: () => void;
};

function getWeekday(date: string) {
	const [day, month, year] = date.split(".").map(Number);
	const parsedDate = new Date(year, month - 1, day);

	return new Intl.DateTimeFormat("ru-RU", {
		weekday: "long",
	}).format(parsedDate);
}

export function ScheduleDayNavigation({
	date,
	canGoToNextDay,
	canGoToPreviousDay,
	onNextDay,
	onPreviousDay,
}: Props) {
	const weekday = date ? getWeekday(date) : null;
	return (
		<div className="sticky top-0 z-10 flex items-center justify-between bg-slate-950 py-3">
			<button
				type="button"
				aria-label="Предыдущий день"
				disabled={!canGoToPreviousDay}
				onClick={onPreviousDay}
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
				disabled={!canGoToNextDay}
				onClick={onNextDay}
				className="flex rounded-lg bg-slate-800 p-2 transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-30"
			>
				<MoveRightIcon size={20} />
			</button>
		</div>
	);
}
