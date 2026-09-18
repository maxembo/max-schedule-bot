type Props = {
	item: string;
	onChangeSelection: () => void;
};
export function SelectedItemHeader({ item, onChangeSelection }: Props) {
	return (
		<div className="flex items-center justify-between gap-3">
			<div className="min-w-0">
				<p className="text-xs text-slate-400">Выбрано</p>
				<p className="truncate font-medium">{item}</p>
			</div>

			<button
				type="button"
				onClick={onChangeSelection}
				className="shrink-0 rounded-lg bg-slate-800 px-3 py-2 text-sm hover:bg-slate-700"
			>
				Изменить
			</button>
		</div>
	);
}
