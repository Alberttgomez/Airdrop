import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_ADSENSE_SETTINGS,
  SAMPLE_PROJECTS,
  SAMPLE_UPDATES,
} from '../data/sampleAirdrops';
import {
  CRYPTORANK_PROJECTS,
  CRYPTORANK_UPDATES,
} from '../data/cryptoRankAirdrops';
import { INITIAL_NEWS_ARTICLES } from '../data/newsData';
import { INITIAL_NEWSLETTER_EDITIONS } from '../data/newsletterData';
import type {
  AdSenseSettings,
  AirdropProject,
  NewsArticle,
  NewsletterEdition,
  PlatformUpdate,
} from '../types';

function mergeBySlug(primary: AirdropProject[], secondary: AirdropProject[]): AirdropProject[] {
  const seen = new Set<string>();
  const merged: AirdropProject[] = [];
  for (const item of [...primary, ...secondary]) {
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      merged.push(item);
    }
  }
  return merged;
}

const INITIAL_PROJECTS: AirdropProject[] = mergeBySlug(SAMPLE_PROJECTS, CRYPTORANK_PROJECTS);
const INITIAL_UPDATES: PlatformUpdate[] = [...SAMPLE_UPDATES, ...CRYPTORANK_UPDATES];

const KEYS = {
  projects: 'novadrop_projects_v4',
  updates: 'novadrop_updates_v4',
  articles: 'dropty_news_articles_v5',
  newsletters: 'dropty_newsletters_v4',
  favorites: 'novadrop_favorites_v1',
  adsense: 'novadrop_adsense_v1',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function usePlatformStore() {
  const [projects, setProjects] = useState<AirdropProject[]>(() =>
    readJson<AirdropProject[]>(KEYS.projects, INITIAL_PROJECTS)
  );
  const [updates, setUpdates] = useState<PlatformUpdate[]>(() =>
    readJson<PlatformUpdate[]>(KEYS.updates, INITIAL_UPDATES)
  );
  const [articles, setArticles] = useState<NewsArticle[]>(() =>
    readJson<NewsArticle[]>(KEYS.articles, INITIAL_NEWS_ARTICLES)
  );
  const [newsletters, setNewsletters] = useState<NewsletterEdition[]>(() =>
    readJson<NewsletterEdition[]>(KEYS.newsletters, INITIAL_NEWSLETTER_EDITIONS)
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    readJson<string[]>(KEYS.favorites, [])
  );
  const [adSense, setAdSense] = useState<AdSenseSettings>(() =>
    readJson<AdSenseSettings>(KEYS.adsense, DEFAULT_ADSENSE_SETTINGS)
  );
  const [compareIds, setCompareIds] = useState<string[]>([]);

  useEffect(() => {
    localStorage.setItem(KEYS.projects, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem(KEYS.updates, JSON.stringify(updates));
  }, [updates]);

  useEffect(() => {
    localStorage.setItem(KEYS.articles, JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
    localStorage.setItem(KEYS.newsletters, JSON.stringify(newsletters));
  }, [newsletters]);

  useEffect(() => {
    localStorage.setItem(KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(KEYS.adsense, JSON.stringify(adSense));
  }, [adSense]);

  const toggleFavorite = useCallback((projectId: string) => {
    setFavorites((prev) =>
      prev.includes(projectId)
        ? prev.filter((id) => id !== projectId)
        : [...prev, projectId]
    );
  }, []);

  const toggleCompare = useCallback((projectId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(projectId)) return prev.filter((id) => id !== projectId);
      if (prev.length >= 3) return [...prev.slice(1), projectId];
      return [...prev, projectId];
    });
  }, []);

  const upsertProject = useCallback((project: AirdropProject) => {
    setProjects((prev) => {
      const exists = prev.some((p) => p.id === project.id);
      return exists ? prev.map((p) => (p.id === project.id ? project : p)) : [project, ...prev];
    });
  }, []);

  const deleteProject = useCallback((projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    setFavorites((prev) => prev.filter((id) => id !== projectId));
    setCompareIds((prev) => prev.filter((id) => id !== projectId));
  }, []);

  const upsertArticle = useCallback((article: NewsArticle) => {
    setArticles((prev) => {
      const exists = prev.some((a) => a.id === article.id);
      return exists ? prev.map((a) => (a.id === article.id ? article : a)) : [article, ...prev];
    });
  }, []);

  const deleteArticle = useCallback((articleId: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== articleId));
  }, []);

  const upsertNewsletter = useCallback((edition: NewsletterEdition) => {
    setNewsletters((prev) => {
      const exists = prev.some((n) => n.id === edition.id);
      return exists ? prev.map((n) => (n.id === edition.id ? edition : n)) : [edition, ...prev];
    });
  }, []);

  const deleteNewsletter = useCallback((editionId: string) => {
    setNewsletters((prev) => prev.filter((n) => n.id !== editionId));
  }, []);

  const addUpdate = useCallback((update: PlatformUpdate) => {
    setUpdates((prev) => [update, ...prev]);
  }, []);

  const deleteUpdate = useCallback((updateId: string) => {
    setUpdates((prev) => prev.filter((u) => u.id !== updateId));
  }, []);

  const resetToSampleData = useCallback(() => {
    setProjects(INITIAL_PROJECTS);
    setUpdates(INITIAL_UPDATES);
    setArticles(INITIAL_NEWS_ARTICLES);
    setNewsletters(INITIAL_NEWSLETTER_EDITIONS);
    setAdSense(DEFAULT_ADSENSE_SETTINGS);
  }, []);

  return {
    projects,
    updates,
    articles,
    newsletters,
    favorites,
    compareIds,
    adSense,
    toggleFavorite,
    toggleCompare,
    setCompareIds,
    upsertProject,
    deleteProject,
    upsertArticle,
    deleteArticle,
    upsertNewsletter,
    deleteNewsletter,
    addUpdate,
    deleteUpdate,
    setAdSense,
    resetToSampleData,
  };
}
