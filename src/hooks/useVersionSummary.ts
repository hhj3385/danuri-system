// src/hooks/useVersionSummary.ts
// /api/versions/summary 에서 슬라이드별 최신 버전 정보를 가져오는 훅

import { useState, useEffect, useCallback } from 'react';

export interface VersionSummaryItem {
  id: number;
  section: 'presentation' | 'process' | 'menu';
  num: number;
  title: string;
  version: string;
  status: 'draft' | 'in-progress' | 'ready';
  updated_at: string;
  change_count: number;
}

export function useVersionSummary(pollInterval = 0) {
  const [summary, setSummary] = useState<VersionSummaryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastFetched, setLastFetched] = useState<Date | null>(null);

  const fetch_ = useCallback(() => {
    fetch('/api/versions/summary')
      .then((r) => {
        if (!r.ok) throw new Error(`API ${r.status}`);
        return r.json() as Promise<VersionSummaryItem[]>;
      })
      .then((data) => {
        setSummary(data);
        setLoading(false);
        setError(null);
        setLastFetched(new Date());
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetch_();
    if (pollInterval > 0) {
      const id = setInterval(fetch_, pollInterval);
      return () => clearInterval(id);
    }
  }, [fetch_, pollInterval]);

  return { summary, loading, error, lastFetched, refresh: fetch_ };
}
