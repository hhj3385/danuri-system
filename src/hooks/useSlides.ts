// src/hooks/useSlides.ts
// 슬라이드 메타데이터를 API(/api/slides)에서 가져오는 훅
// API 서버가 오프라인이면 error 상태로 전환 (컴포넌트에서 fallback 처리)

import { useState, useEffect } from 'react';

export interface SlideRecord {
  id: number;
  section: string;
  num: number;
  title: string;
  subtitle: string;
  accent: string;
  category: string;
  description: string;
  sections: string[];
  status: 'draft' | 'in-progress' | 'ready';
  version: string;
  file_path: string;
  updated_at: string;
}

export function useSlides(section?: string) {
  const [slides, setSlides] = useState<SlideRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const url = section ? `/api/slides?section=${section}` : '/api/slides';

    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`API ${r.status}`);
        return r.json() as Promise<SlideRecord[]>;
      })
      .then((data) => {
        setSlides(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, [section]);

  return { slides, loading, error };
}
