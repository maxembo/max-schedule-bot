import type { Lesson, SearchType } from "../types";

const directoryTypes: Record<SearchType, string> = {
	teacher: "Teacher",
	group: "Group",
	auditory: "Auditory",
};

const baseUrl = "/kis/";

export async function getDirectoryItems(
	type: SearchType,
	signal: AbortSignal,
): Promise<string[]> {
	const response = await fetch(`${baseUrl}list?type=${directoryTypes[type]}`, {
		signal,
	});

	if (!response.ok) {
		throw new Error(`Ошибка HTTP: ${response.status}`);
	}

	return (await response.json()) as string[];
}

export async function getSchedule(
	type: Exclude<SearchType, "auditory">,
	item: string,
	signal: AbortSignal,
): Promise<Lesson[][]> {
	const response = await fetch(
		`${baseUrl}json/${type}/${encodeURIComponent(item)}`,
		{ signal },
	);

	if (!response.ok) {
		throw new Error(`Ошибка HTTP: ${response.status}`);
	}

	return (await response.json()) as Lesson[][];
}
