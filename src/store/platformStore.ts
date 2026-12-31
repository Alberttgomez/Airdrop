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
import type { AdSenseSettings, AirdropProject, PlatformUpdate } from '../types';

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
  favorites: 'novadrop_favorites_v1',
  adsense: 'novadrop_adsense_v1',
  adminSession: 'novadrop_admin_auth_v1',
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
      if (exists) {
        return prev.map((p) => (p.id === project.id ? project : p));
      }
      return [project, ...prev];
    });
  }, []);

  const deleteProject = useCallback((projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    setFavorites((prev) => prev.filter((id) => id !== projectId));
    setCompareIds((prev) => prev.filter((id) => id !== projectId));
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
    setAdSense(DEFAULT_ADSENSE_SETTINGS);
  }, []);

  return {
    projects,
    updates,
    favorites,
    compareIds,
    adSense,
    toggleFavorite,
    toggleCompare,
    setCompareIds,
    upsertProject,
    deleteProject,
    addUpdate,
    deleteUpdate,
    setAdSense,
    resetToSampleData,
    adminSessionKey: KEYS.adminSession,
  };
}
