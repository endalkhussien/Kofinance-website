export type Post = {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  content: string;
};

export const POSTS_ARRAY: Post[] = [
  {
    slug: "welcome",
    date: "2026-02-01",
    title: "Welcome to KoFinance",
    excerpt: "An introduction to KoFinance and how we help cooperatives.",
    content: "Welcome — KoFinance helps cooperatives modernize with simple tooling.",
  },
  {
    slug: "digital-sacco",
    date: "2026-01-15",
    title: "Digital systems for SACCOs",
    excerpt: "How digital workflows increase transparency and reach.",
    content: "Digital systems can help SACCOs scale and improve member trust.",
  },
];

export const POSTS_MAP: Record<string, Post> = Object.fromEntries(
  POSTS_ARRAY.map((p) => [p.slug, p])
);
