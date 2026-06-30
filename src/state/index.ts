import type { Notice, NoticeFilter, NoticeSort } from "../types/index.js";
export let notices: Notice[] = [];
export let saved: string[] =
  (JSON.parse(localStorage.getItem("savedNotices") ?? "[]") as string[]) || [];
export let currentFilter: NoticeFilter = "All";
export let currentSearch = "";
export let currentSort: NoticeSort = "newest";
export const setCurrentSearch = (value: string) => {
  currentSearch = value;
};
export const setCurrentFilter = (value: NoticeFilter) => {
  currentFilter = value;
};
export const setCurrentSort = (value: NoticeSort) => {
  currentSort = value;
};

export const toggleSave = (id: string) => {
  if (saved.includes(id)) {
  saved = saved.filter((item) => item !== id);
} else {
  saved = [...saved, id];
}localStorage.setItem("savedNotices", JSON.stringify(saved));
};

export const addNotice = ({
  title,
  body,
  dept,
}: {
  title: string;
  body: string;
  dept: string;
}): void => {
  const obj: Notice = {
    id: String(Date.now()),
    title: title,
    body: body,
    dept: dept,
    author: "You",
    createdOn: new Date().toISOString(),
  };

  notices.push(obj);
};

export const deleteNotice = (id: string) => {
  notices = notices.filter((n) => n.id !== id);
};

export const getFiltered = () => {
  const filtered = notices.filter((n) => {
    const matchedDept = currentFilter === "All" || n.dept === currentFilter;
    const matchedSearch = n.title
      .toLowerCase()
      .includes(currentSearch.toLowerCase());
    return matchedDept && matchedSearch;
  });

  const sorted = filtered.sort((a, b) => {
    if (currentSort === "newest") {
      return new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime();
    } else if (currentSort === "oldest") {
      return new Date(a.createdOn).getTime() - new Date(b.createdOn).getTime();
    } else {
      return a.title.localeCompare(b.title);
    }
  });

  return sorted;
};
