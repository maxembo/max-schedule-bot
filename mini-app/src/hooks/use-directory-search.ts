import { useState } from "react";

export function useDirectorySearch(items: string[]) {
	const [search, setSearch] = useState("");

	const normalizedSearch = search.trim().toLocaleLowerCase("ru-RU");

	const filteredItems = normalizedSearch
		? items.filter((item) =>
				item.toLocaleLowerCase("ru-RU").includes(normalizedSearch),
			)
		: items;

	const clearSearch = () => {
		setSearch("");
	};

	return {
		search,
		filteredItems,
		setSearch,
		clearSearch,
	};
}
