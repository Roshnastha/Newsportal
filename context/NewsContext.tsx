"use client";

import React, {
  createContext,
  useEffect,
  useContext,
  useState,
  useCallback,
} from "react";
import { newsArticles, NewsArticle } from "@/lib/news-data";
import { hardcodedArticles, DBArticle } from "@/lib/newsdata";

export type { DBArticle };

interface NewsContextType {
  articles: NewsArticle[];
  dbArticles: DBArticle[];
  addArticle: (article: Omit<NewsArticle, "id">) => void;
  updateArticle: (id: number, article: Partial<NewsArticle>) => void;
  deleteArticle: (id: number) => void;
  refreshArticles: () => void;
}

const NewsContext = createContext<NewsContextType | undefined>(undefined);

export function NewsProvider({ children }: { children: React.ReactNode }) {
  const [articles, setArticles] = useState<NewsArticle[]>(newsArticles);
  const [dbArticles, setDbArticles] = useState<DBArticle[]>(hardcodedArticles);

  const fetchDBArticles = useCallback(async () => {
    try {
      const res = await fetch("/api/articles");
      if (res.ok) {
        const data = await res.json();
        if (data.articles && data.articles.length > 0) {
          setDbArticles(data.articles);
        }
      }
    } catch {
      // keep hardcoded data on error
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch("/api/articles");
        if (res.ok && !cancelled) {
          const data = await res.json();
          if (data.articles && data.articles.length > 0) {
            setDbArticles(data.articles);
          }
        }
      } catch {
        // keep hardcoded data on error
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const addArticle = useCallback(
    (article: Omit<NewsArticle, "id">) => {
      const newId = Math.max(...articles.map((a) => a.id), 0) + 1;
      setArticles((prev) => [{ ...article, id: newId }, ...prev]);
    },
    [articles],
  );

  const updateArticle = useCallback(
    (id: number, updates: Partial<NewsArticle>) => {
      setArticles((prev) =>
        prev.map((article) =>
          article.id === id ? { ...article, ...updates } : article,
        ),
      );
    },
    [],
  );

  const deleteArticle = useCallback((id: number) => {
    setArticles((prev) => prev.filter((article) => article.id !== id));
  }, []);

  return (
    <NewsContext.Provider
      value={{
        articles,
        dbArticles,
        addArticle,
        updateArticle,
        deleteArticle,
        refreshArticles: fetchDBArticles,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
}

export function useNews() {
  const context = useContext(NewsContext);
  if (!context) throw new Error("useNews must be used within NewsProvider");
  return context;
}
