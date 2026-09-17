import { Search } from "lucide-react";
import type { SearchType } from "../types";

const placeholders = {
	teacher: "Поиск преподавателя",
	auditory: "Поиск аудитории",
	group: "Поиск группы",
};

type Props = {
	type: SearchType;
	search: string;
	onSearchChange: (value: string) => void;
};

export function SearchInput({ type, search, onSearchChange }: Props) {
	return (
		<div className="relative">
			<Search
				size={18}
				className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
			/>

			<input
				value={search}
				onChange={(event) => onSearchChange(event.target.value)}
				className="w-full rounded-xl bg-gray-800 py-3 pl-10 pr-4 text-white outline-none"
				placeholder={placeholders[type]}
			/>
		</div>
	);
}
