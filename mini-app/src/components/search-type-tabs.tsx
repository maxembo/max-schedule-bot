import type { SearchType } from "../types";

type SearchOption = {
	value: SearchType;
	label: string;
};

const searchTypes: SearchOption[] = [
	{ value: "teacher", label: "Преподаватель" },
	{ value: "group", label: "Группа" },
	{ value: "auditory", label: "Аудитория" },
];

type Props = {
	type: SearchType | null;
	onTypeSelect: (item: SearchType) => void;
};

export function SearchTypeTabs({ type, onTypeSelect }: Props) {
	return (
		<div className="grid grid-cols-3 overflow-hidden rounded-xl bg-slate-800 p-1">
			{searchTypes.map((item) => (
				<button
					key={item.value}
					type="button"
					onClick={() => onTypeSelect(item.value)}
					className={`min-w-0 rounded-lg px-0.5 py-2.5 text-[11px] font-medium transition min-[360px]:px-1 min-[360px]:text-xs sm:px-2 sm:text-sm ${
						type === item.value
							? "bg-blue-600 text-white shadow"
							: "text-slate-300 hover:text-white"
					}`}
				>
					{item.label}
				</button>
			))}
		</div>
	);
}
