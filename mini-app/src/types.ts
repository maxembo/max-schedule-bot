export type Lesson = {
	Date: string;
	Time: string;
	TimeStart: string;
	TimeEnd: string;
	Subject: string;
	Type: string;
	Teacher: string;
	Auditory: string;
	Groups: string[];
	Subgroup: number;
};

export type SearchType = "teacher" | "group" | "auditory";
