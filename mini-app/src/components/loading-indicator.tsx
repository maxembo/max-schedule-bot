import { LoaderCircle } from "lucide-react";

export function LoadingIndicator() {
	return (
		<div
			role="status"
			className="flex items-center justify-center py-8 text-blue-400"
		>
			<LoaderCircle aria-hidden="true" className="h-6 w-6 animate-spin" />
			<span className="sr-only">Загрузка</span>
		</div>
	);
}
