import { LoadingIndicator } from "./loading-indicator";

type Props = {
	isLoading: boolean;
	error: string | null;
	items: string[];
	onSelect?: (item: string) => void;
};

export function SearchResults({ isLoading, error, items, onSelect }: Props) {
	if (isLoading) {
		return <LoadingIndicator />;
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
