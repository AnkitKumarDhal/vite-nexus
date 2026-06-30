import type { Notice } from "../types/index.js";
const departments = ["CSE", "IT", "BioTech", "ECE", "EIE", "Comp. Engg."];

const authors = [
  "Biswajit Samantray",
  "Simanta Ku. Nayak",
  "Gourab Choudhary",
  "Aditya Tripathy",
  "Partha Sarathi Patra",
];

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return String(error);
}

export async function loadNotices(): Promise<Notice[]> {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=18",
    );
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data: Notice[] = await response.json() as Notice[];
    return data.map((post) => ({
      id: String(post.id),
      createdOn: new Date(
        Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000,
      ).toISOString(),
      title: post.title,
      body: post.body,
      dept: departments[Math.floor(Math.random() * departments.length)]!,
      author: authors[Math.floor(Math.random() * authors.length)]!,
    }));
  } catch (error) {
    console.error(getErrorMessage(error));
    throw error;
  }
}
