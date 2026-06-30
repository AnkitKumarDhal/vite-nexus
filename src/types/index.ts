export interface Notice {
  id: string;
  createdOn: string;
  title: string;
  body: string;
  dept: string;
  author: string;
}

export type NoticeFilter =
  | "All"
  | "CSE"
  | "IT"
  | "BioTech"
  | "ECE"
  | "EIE"
  | "Comp. Engg.";

export type NoticeSort = "newest" | "oldest" | "alphabetical";

export type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };
