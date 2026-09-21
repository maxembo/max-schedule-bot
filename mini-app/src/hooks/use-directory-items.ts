import { useEffect, useState } from "react";
import { getDirectoryItems } from "../api/kis-api";
import type { SearchType } from "../types";
import { getErrorMessage } from "../utils/get-error-message";

export function useDirectoryItems(type: SearchType | null) {
	const [items, setItems] = useState<string[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const [retryCount, setRetryCount] = useState(0);

	useEffect(() => {
		const controller = new AbortController();

		if (!type) {
			return;
		}

		const fetchData = async () => {
			setIsLoading(true);
			setError(null);

			try {
				const data = await getDirectoryItems(type, controller.signal);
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
	}, [type, retryCount]);

	const retry = () => {
		setRetryCount((current) => current + 1);
	};

	return { items, isLoading, error, retry };
}
