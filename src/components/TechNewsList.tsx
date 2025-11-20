import React, { useEffect, useState } from 'react';
import { fetchHackerNewsTopStories, HNStory } from '../services/newsService';

export default function TechNewsList() {
  const [stories, setStories] = useState<HNStory[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchHackerNewsTopStories(5)
      .then((s) => setStories(s))
      .catch((e) => setError(e?.message || 'Failed to load news'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-4">Loading tech news...</div>;
  if (error) return <div className="p-4 text-red-600">Error loading news: {error}</div>;
  if (!stories || stories.length === 0) return <div className="p-4">No news available.</div>;

  return (
    <div className="p-4 bg-white shadow rounded">
      <h3 className="text-lg font-semibold mb-2">Tech News</h3>
      <ul className="space-y-3">
        {stories.map((s) => (
          <li key={s.id} className="flex justify-between items-start">
            <div>
              <a
                href={s.url || `https://news.ycombinator.com/item?id=${s.id}`}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline"
              >
                {s.title}
              </a>
              <div className="text-sm text-gray-500">by {s.by} • {new Date(s.time * 1000).toLocaleString()}</div>
            </div>
            <div className="text-sm text-gray-700 font-medium">{s.score} pts</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
