import type { SearchType } from "../types";
import { RetryButton } from "./retry-button";
import { SearchInput } from "./search-input";
import { SearchResults } from "./search-results";

type Props = {
	type: SearchType;
	search: string;
	items: string[];
	isLoading: boolean;
	error: string | null;
	onSearchChange: (value: string) => void;
	onSelect?: (item: string) => void;
	onRetry: () => void;
};

export function DirectorySelection({
	type,
	search,
	onSearchChange,
	items,
	isLoading,
	error,
	onSelect,
	onRetry,
}: Props) {
	const hasSearch = Boolean(search.trim());
	return (
		<div className="flex min-h-0 flex-1 flex-col">
			<SearchInput
				type={type}
				search={search}
				onSearchChange={onSearchChange}
			/>
			<p className="mt-2 text-xs text-slate-400">
				{hasSearch ? `Найдено: ${items.length}` : `Всего: ${items.length}`}
			</p>
			<div className="app-scrollbar mt-2 min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
				{error ? (
					<RetryButton onRetry={onRetry} error={error} />
				) : (
					<SearchResults
						isLoading={isLoading}
						items={items}
						onSelect={onSelect}
					/>
				)}
			</div>
		</div>
	);
}
