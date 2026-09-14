import { MoveLeftIcon, MoveRightIcon, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { baseUrl, directoryTypes } from "./api/kisApi";
import { useDebounce } from "use-debounce";
import ScheduleView from "./ScheduleView";
import type { Lesson, SearchType } from "./types";

type SearchOption = {
	value: SearchType;
	label: string;
};

const searchTypes: SearchOption[] = [
	{ value: "teacher", label: "Преподаватель" },
	{ value: "auditory", label: "Аудитория" },
	{ value: "group", label: "Группа" },
];

const buttonClass =
	"w-full rounded-lg px-2 py-2 text-xs font-medium transition active:scale-[0.98]";

const placeholders = {
	teacher: "Поиск преподавателя",
	auditory: "Поиск аудитории",
	group: "Поиск группы",
};

type SearchResultsProps = {
	isLoading: boolean;
	error: string | null;
	items: string[];
	onSelect?: (item: string) => void;
	itemIndex: number;
};

function getErrorMessage(error: unknown) {
	return error instanceof Error
		? error.message
		: "Произошла неизвестная ошибка";
}

function SearchResults({
	isLoading,
	error,
	items,
	onSelect,
	itemIndex,
}: SearchResultsProps) {
	if (isLoading) {
		return <p className="text-sm text-slate-400">Загрузка…</p>;
	}

	if (error) {
		return <p className="text-sm text-red-400">{error}</p>;
	}

	if (items.length === 0) {
		return <p className="text-sm text-slate-400">Ничего не найдено</p>;
	}

	return (
		<div className="max-h-64 space-y-1 overflow-y-auto">
			{items.slice(itemIndex, itemIndex + 20).map((item) =>
				onSelect ? (
					<button
						key={item}
						type="button"
						className="w-full rounded-lg bg-slate-800 px-3 py-2 text-left text-sm text-white hover:bg-slate-700"
						onClick={() => onSelect(item)}
					>
						{item}
					</button>
				) : (
					<div
						key={item}
						className="w-full rounded-lg bg-slate-800 px-3 py-2 text-left text-sm text-slate-200"
					>
						{item}
					</div>
				),
			)}
		</div>
	);
}

function App() {
	const [selectedType, setSelectedType] = useState<SearchType | null>(null);
	const [search, setSearch] = useState("");

	const [items, setItems] = useState<string[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const [selectedItem, setSelectedItem] = useState<string | null>(null);

	const [schedule, setSchedule] = useState<Lesson[][]>([]);
	const [isScheduleLoading, setIsScheduleLoading] = useState(false);
	const [scheduleError, setScheduleError] = useState<string | null>(null);

	const [itemIndex, setItemIndex] = useState(0);

	useEffect(() => {
		const controller = new AbortController();

		if (!selectedType) {
			return;
		}

		const fetchData = async () => {
			setIsLoading(true);
			setError(null);

			try {
				const response = await fetch(
					`${baseUrl}list?type=${directoryTypes[selectedType]}`,
					{ signal: controller.signal },
				);

				if (!response.ok) {
					throw new Error(`HTTP error! Status: ${response.status}`);
				}

				const data = (await response.json()) as string[];
				if (!controller.signal.aborted) {
					setItems(data);
				}
			} catch (error) {
				if (!controller.signal.aborted) {
					console.error("Ошибка:", error);
					setError(getErrorMessage(error));
				}
			} finally {
				if (!controller.signal.aborted) {
					setIsLoading(false);
				}
			}
		};

		fetchData();

		return () => {
			controller.abort();
		};
	}, [selectedType]);

	const [debouncedSearch] = useDebounce(search, 400);

	const normalizedSearch = debouncedSearch.trim().toLocaleLowerCase("ru-RU");

	const filteredItems = normalizedSearch
		? items.filter((item) =>
				item
					.toLocaleString()
					.toLocaleLowerCase("ru-RU")
					.includes(normalizedSearch),
			)
		: items;

	useEffect(() => {
		if (!selectedType || !selectedItem || selectedType === "auditory") {
			return;
		}

		const controller = new AbortController();

		const fetchSchedule = async () => {
			setSchedule([]);
			setIsScheduleLoading(true);
			setScheduleError(null);

			try {
				const response = await fetch(
					`${baseUrl}json/${selectedType}/${encodeURIComponent(selectedItem)}`,
					{ signal: controller.signal },
				);

				if (!response.ok) {
					throw new Error(`Ошибка HTTP: ${response.status}`);
				}

				const data = (await response.json()) as Lesson[][];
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
	}, [selectedType, selectedItem]);

	const handleItemSelect = (item: string) => {
		setSelectedItem(item);
	};

	const handleTypeSelect = (type: SearchType) => {
		setSelectedType(type);
		setSearch("");
		setItemIndex(0);
		setSelectedItem(null);
		setSchedule([]);
		setIsScheduleLoading(false);
	};

	const handleClick = () => {
		setSelectedItem(null);
		setSchedule([]);
		setScheduleError(null);
		setIsScheduleLoading(false);
	};
	return (
		<>
			<main className="min-h-screen p-4">
				<section className="flex flex-col mx-auto w-full max-w-sm rounded-2xl bg-slate-900 p-4 shadow-xl gap-5">
					<div className="flex items-center gap-4">
						<img
							src="/vgltu_logo_vector.svg"
							alt="Логотип ВГЛТУ"
							className="h-10 w-10"
						/>
						<h1 className="mb-3 text-lg font-semibold text-white">
							Расписание ВГЛТУ
						</h1>
					</div>

					<div className="grid grid-cols-3 gap-2">
						{searchTypes.map((item) => (
							<button
								key={item.value}
								className={`${buttonClass} ${
									selectedType === item.value
										? "bg-blue-600 text-white"
										: "bg-slate-800 text-slate-200 hover:bg-slate-700"
								}`}
								onClick={() => handleTypeSelect(item.value)}
							>
								{item.label}
							</button>
						))}
					</div>

					{selectedItem && <p>Выбрано: {selectedItem}</p>}

					{selectedItem && (
						<div>
							<button
								className="w-40 bg-slate-700 rounded-2xl hover:bg-blue-600"
								type="button"
								onClick={handleClick}
							>
								Изменить выбор
							</button>
							<ScheduleView
								schedule={schedule}
								isLoading={isScheduleLoading}
								error={scheduleError}
							/>
						</div>
					)}
					{selectedType && !selectedItem && (
						<div className="mt-4">
							<div className="relative">
								<Search
									size={18}
									className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
								/>
								<input
									value={search}
									onChange={(event) => {
										setSearch(event.target.value);
										setItemIndex(0);
									}}
									className="w-full rounded-xl bg-gray-800 py-3 pl-10 pr-4 text-white outline-none"
									placeholder={placeholders[selectedType]}
								/>
							</div>

							<div className="mt-2 space-y-2">
								<SearchResults
									isLoading={isLoading}
									error={error}
									items={filteredItems}
									itemIndex={itemIndex}
									onSelect={
										selectedType === "auditory" ? undefined : handleItemSelect
									}
								/>
								{filteredItems.length > 20 && (
									<div className="flex items-center justify-between">
										<button
											type="button"
											disabled={itemIndex === 0}
											onClick={() =>
												setItemIndex((current) => Math.max(0, current - 20))
											}
										>
											<MoveLeftIcon />
										</button>
										<button
											type="button"
											disabled={itemIndex + 20 >= filteredItems.length}
											onClick={() => setItemIndex((current) => current + 20)}
										>
											<MoveRightIcon />
										</button>
									</div>
								)}
							</div>
						</div>
					)}
				</section>
			</main>
		</>
	);
}

export default App;
