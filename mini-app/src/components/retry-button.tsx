type Props = {
	error: string;
	onRetry: () => void;
};

export function RetryButton({ error, onRetry }: Props) {
	return (
		<div className="flex flex-col items-center gap-5 pt-6">
			<p className="text-lg text-red-400">{error}</p>
			<button
				type="button"
				className="bg-slate-500 rounded-md px-3 py-2"
				onClick={onRetry}
			>
				Повторить
			</button>
		</div>
	);
}
