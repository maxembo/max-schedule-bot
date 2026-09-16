import { LoaderCircle, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { baseUrl, directoryTypes } from "./api/kisApi";
import { useDebounce } from "use-debounce";
import type { Lesson, SearchType } from "./types";
import ScheduleView from "./schedule-view";

type SearchOption = {
	value: SearchType;
	label: string;
};

const searchTypes: SearchOption[] = [
	{ value: "teacher", label: "Преподаватель" },
	{ value: "group", label: "Группа" },
	{ value: "auditory", label: "Аудитория" },
];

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
}: SearchResultsProps) {
	if (isLoading) {
		return (
			<div
				role="status"
				className="flex items-center justify-center py-8 text-blue-400"
			>
				<LoaderCircle aria-hidden="true" className="h-6 w-6 animate-spin" />
				<span className="sr-only">Загрузка списка</span>
			</div>
		);
	}

	if (error) {
		return <p className="text-sm text-red-400">{error}</p>;
	}

	if (items.length === 0) {
		return <p className="text-sm text-slate-400">Ничего не найдено</p>;
	}

	return (
		<div className="space-y-1">
			{items.map((item) =>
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

export default function MiniApp() {
	const [selectedType, setSelectedType] = useState<SearchType | null>(null);
	const [search, setSearch] = useState("");

	const [items, setItems] = useState<string[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const [selectedItem, setSelectedItem] = useState<string | null>(null);

	const [schedule, setSchedule] = useState<Lesson[][]>([]);
	const [isScheduleLoading, setIsScheduleLoading] = useState(false);
	const [scheduleError, setScheduleError] = useState<string | null>(null);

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
			<main className="min-h-dvh w-full bg-slate-950 text-white">
				<section className="mx-auto flex flex-col h-dvh w-full max-w-3xl gap-5 overflow-hidden p-4">
					<div className="flex items-center justify-center gap-4">
						<img
							src="/vgltu_logo_vector.svg"
							alt="Логотип ВГЛТУ"
							className="h-10 w-10"
						/>
						<h1 className="mb-3 text-lg font-semibold text-white">
							Расписание ВГЛТУ
						</h1>
					</div>
					<div className="grid grid-cols-3 overflow-hidden rounded-xl bg-slate-800 p-1">
						{searchTypes.map((item) => (
							<button
								key={item.value}
								type="button"
								onClick={() => handleTypeSelect(item.value)}
								className={`min-w-0 rounded-lg px-0.5 py-2.5 text-[11px] font-medium transition min-[360px]:px-1 min-[360px]:text-xs sm:px-2 sm:text-sm ${
									selectedType === item.value
										? "bg-blue-600 text-white shadow"
										: "text-slate-300 hover:text-white"
								}`}
							>
								{item.label}
							</button>
						))}
					</div>
					{selectedItem && (
						<div className="app-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain pb-4">
							<div className="flex items-center justify-between gap-3">
								<div className="min-w-0">
									<p className="text-xs text-slate-400">Выбрано</p>
									<p className="truncate font-medium">{selectedItem}</p>
								</div>

								<button
									type="button"
									onClick={handleClick}
									className="shrink-0 rounded-lg bg-slate-800 px-3 py-2 text-sm hover:bg-slate-700"
								>
									Изменить
								</button>
							</div>
							<ScheduleView
								schedule={schedule}
								isLoading={isScheduleLoading}
								error={scheduleError}
							/>
						</div>
					)}
					{selectedType && !selectedItem && (
						<div className="flex min-h-0 flex-1 flex-col">
							<div className="relative">
								<Search
									size={18}
									className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
								/>

								<input
									value={search}
									onChange={(event) => setSearch(event.target.value)}
									className="w-full rounded-xl bg-gray-800 py-3 pl-10 pr-4 text-white outline-none"
									placeholder={placeholders[selectedType]}
								/>
							</div>

							<p className="mt-2 text-xs text-slate-400">
								{normalizedSearch
									? `Найдено: ${filteredItems.length}`
									: `Всего: ${items.length}`}
							</p>
							<div className="app-scrollbar mt-2 min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
								<SearchResults
									isLoading={isLoading}
									error={error}
									items={filteredItems}
									onSelect={
										selectedType === "auditory" ? undefined : handleItemSelect
									}
								/>
							</div>
						</div>
					)}
				</section>
			</main>
		</>
	);
}
