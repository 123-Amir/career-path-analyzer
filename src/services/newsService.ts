export type HNStory = {
  id: number;
  title: string;
  url?: string;
  score: number;
  time: number;
  by: string;
};

export async function fetchHackerNewsTopStories(limit = 5): Promise<HNStory[]> {
  const res = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
  if (!res.ok) throw new Error('Failed to fetch top stories');
  const ids: number[] = await res.json();
  const top = ids.slice(0, limit);

  const items = await Promise.all(
    top.map(async (id) => {
      const r = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
      if (!r.ok) return null;
      return r.json();
    })
  );

  return items
    .filter(Boolean)
    .map((it: any) => ({
      id: it.id,
      title: it.title || 'No title',
      url: it.url,
      score: it.score || 0,
      time: it.time || 0,
      by: it.by || 'unknown',
    }));
}
