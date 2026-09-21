import { useState } from "react";
import type { SearchType } from "./types";
import ScheduleView from "./components/schedule-view";
import { SearchTypeTabs } from "./components/search-type-tabs";
import { useDirectorySearch } from "./hooks/use-directory-search";
import { useDirectoryItems } from "./hooks/use-directory-items";
import { useSchedule } from "./hooks/use-schedule";
import { SelectedItemHeader } from "./components/selected-item-header";
import { DirectorySelection } from "./components/directory-selection";

export default function MiniApp() {
	const [selectedType, setSelectedType] = useState<SearchType | null>(null);

	const [selectedItem, setSelectedItem] = useState<string | null>(null);

	const {
		schedule,
		isScheduleLoading,
		scheduleError,
		clearSchedule,
		retrySchedule,
	} = useSchedule({
		type: selectedType,
		item: selectedItem,
	});

	const { items, isLoading, error, retry } = useDirectoryItems(selectedType);

	const { search, filteredItems, setSearch, clearSearch } =
		useDirectorySearch(items);

	const handleItemSelect = (item: string) => {
		setSelectedItem(item);
	};

	const handleTypeSelect = (type: SearchType) => {
		setSelectedType(type);
		clearSearch();
		setSelectedItem(null);
		clearSchedule();
	};

	const handleChangeSelection = () => {
		setSelectedItem(null);
		clearSchedule();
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
					<SearchTypeTabs type={selectedType} onTypeSelect={handleTypeSelect} />
					{selectedItem && (
						<div className="app-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain pb-4">
							<SelectedItemHeader
								item={selectedItem}
								onChangeSelection={handleChangeSelection}
							/>
							<ScheduleView
								schedule={schedule}
								isLoading={isScheduleLoading}
								error={scheduleError}
								onRetry={retrySchedule}
							/>
						</div>
					)}
					{selectedType && !selectedItem && (
						<DirectorySelection
							type={selectedType}
							search={search}
							onSearchChange={setSearch}
							items={filteredItems}
							isLoading={isLoading}
							error={error}
							onRetry={retry}
							onSelect={
								selectedType === "auditory" ? undefined : handleItemSelect
							}
						/>
					)}
				</section>
			</main>
		</>
	);
}
