/**
 * Database & Persistence Service - Supabase Cloud Database (PostgreSQL)
 * Project: Concurso Câmara de Petrolina/PE (IDECAN)
 */

import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://knxiketttiukrzvrqhsv.supabase.co';
export const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtueGlrZXR0dGl1a3J6dnJxaHN2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI3MjgwODYsImV4cCI6MjEwODMwNDA4Nn0.2zFbR2aGKi_c688G3EqbtYaAQIs3nb4dLvD04UKLVUM';

// Uses the active Supabase table in this project with an isolated key per user for Petrolina
export const TABLE_NAME = 'mossoro_study_progress';
const cloudKey = (username) => `petrolina_${username}`;

// Single Supabase client instance
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const LOCAL_STORAGE_PREFIX = 'petrolina_study_progress_';
const FINANCE_STORAGE_PREFIX = 'petrolina_finance_plan_';
const SIMULADO_STORAGE_PREFIX = 'petrolina_simulado_state_v1';
const REVISAO_STORAGE_PREFIX = 'petrolina_revisao_stats_';

export const SUPABASE_SETUP_SQL = `-- Tabela utilizada no Supabase (já ativa em public.mossoro_study_progress):
CREATE TABLE IF NOT EXISTS public.mossoro_study_progress (
  username text PRIMARY KEY,
  data jsonb NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.mossoro_study_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Acesso publico ao progresso do concurso"
ON public.mossoro_study_progress
FOR ALL
USING (true)
WITH CHECK (true);
`;

async function fetchCloudRow(username) {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('data')
    .eq('username', cloudKey(username))
    .maybeSingle();

  if (error) {
    throw error;
  }
  return data?.data || null;
}

async function upsertCloudData(username, patch) {
  const existingData = await fetchCloudRow(username).catch(() => ({}));
  const mergedData = {
    ...(existingData || {}),
    ...patch,
    updatedAt: new Date().toISOString()
  };

  const { error } = await supabase
    .from(TABLE_NAME)
    .upsert(
      {
        username: cloudKey(username),
        data: mergedData,
        updated_at: new Date().toISOString()
      },
      { onConflict: 'username' }
    );

  if (error) {
    throw error;
  }
  return mergedData;
}

/**
 * Load Study Progress for a specific user directly from Supabase Cloud.
 * If the cloud row doesn't exist yet but browser localStorage has progress, migrates it up automatically.
 */
export async function loadStudyProgress(username) {
  let localCached = null;
  try {
    const cached = localStorage.getItem(`${LOCAL_STORAGE_PREFIX}${username}`);
    if (cached) localCached = JSON.parse(cached);
  } catch (e) {}

  try {
    const cloudData = await fetchCloudRow(username);

    if (cloudData) {
      const studyData = {
        completedTopics: cloudData.completedTopics || [],
        notes: cloudData.notes || {},
        quizAnswers: cloudData.quizAnswers || {},
        updatedAt: cloudData.updatedAt || new Date().toISOString()
      };
      try {
        localStorage.setItem(`${LOCAL_STORAGE_PREFIX}${username}`, JSON.stringify(studyData));
      } catch (e) {}
      return studyData;
    }

    // First-time cloud migration from existing localStorage
    if (
      localCached &&
      ((localCached.completedTopics && localCached.completedTopics.length > 0) ||
        Object.keys(localCached.notes || {}).length > 0 ||
        Object.keys(localCached.quizAnswers || {}).length > 0)
    ) {
      await upsertCloudData(username, {
        completedTopics: localCached.completedTopics || [],
        notes: localCached.notes || {},
        quizAnswers: localCached.quizAnswers || {}
      });
      return localCached;
    }
  } catch (err) {
    console.warn('[Supabase Cloud] Erro ao buscar progresso:', err?.message || err);
  }

  if (localCached) return localCached;

  return { completedTopics: [], notes: {}, quizAnswers: {}, updatedAt: new Date().toISOString() };
}

/**
 * Save Study Progress for a specific user directly to Supabase Cloud
 */
export async function saveStudyProgress(username, studyData) {
  const payload = {
    completedTopics: studyData.completedTopics || [],
    notes: studyData.notes || {},
    quizAnswers: studyData.quizAnswers || {},
    updatedAt: new Date().toISOString()
  };

  try {
    localStorage.setItem(`${LOCAL_STORAGE_PREFIX}${username}`, JSON.stringify(payload));
  } catch (e) {}

  try {
    const mergedData = await upsertCloudData(username, payload);
    return { success: true, data: mergedData };
  } catch (err) {
    console.error('[Supabase Cloud] Erro ao salvar progresso:', err?.message || err);
    return { success: false, error: err?.message || String(err) };
  }
}

/**
 * Load Simulado answers from Supabase Cloud (with localStorage fallback & migration)
 */
export async function loadSimuladoAnswers(username) {
  let localAnswers = {};
  try {
    const saved = localStorage.getItem(`${SIMULADO_STORAGE_PREFIX}_${username}`) || localStorage.getItem(SIMULADO_STORAGE_PREFIX);
    if (saved) {
      const parsed = JSON.parse(saved);
      localAnswers = parsed.answers || {};
    }
  } catch (e) {}

  if (!username) return localAnswers;

  try {
    const cloudData = await fetchCloudRow(username);
    if (cloudData?.simuladoAnswers && Object.keys(cloudData.simuladoAnswers).length > 0) {
      try {
        localStorage.setItem(
          `${SIMULADO_STORAGE_PREFIX}_${username}`,
          JSON.stringify({ answers: cloudData.simuladoAnswers })
        );
      } catch (e) {}
      return cloudData.simuladoAnswers;
    }

    if (Object.keys(localAnswers).length > 0) {
      await upsertCloudData(username, { simuladoAnswers: localAnswers });
    }
  } catch (err) {
    console.warn('[Supabase Cloud] Erro ao buscar simulados:', err?.message || err);
  }

  return localAnswers;
}

/**
 * Save Simulado answers to Supabase Cloud
 */
export async function saveSimuladoAnswers(username, answers) {
  try {
    localStorage.setItem(
      `${SIMULADO_STORAGE_PREFIX}_${username || 'anon'}`,
      JSON.stringify({ answers })
    );
  } catch (e) {}

  if (!username) return { success: false, error: 'Usuário não autenticado' };

  try {
    await upsertCloudData(username, { simuladoAnswers: answers });
    return { success: true };
  } catch (err) {
    console.error('[Supabase Cloud] Erro ao salvar simulado:', err?.message || err);
    return { success: false, error: err?.message || String(err) };
  }
}

/**
 * Load / Save Review history & per-topic accuracy to Supabase Cloud
 */
export async function loadRevisaoStats(username) {
  let localStats = { history: [], weakTopics: {} };
  try {
    const saved = localStorage.getItem(`${REVISAO_STORAGE_PREFIX}${username}`);
    if (saved) localStats = JSON.parse(saved);
  } catch (e) {}

  if (!username) return localStats;

  try {
    const cloudData = await fetchCloudRow(username);
    if (cloudData?.revisaoStats) {
      try {
        localStorage.setItem(`${REVISAO_STORAGE_PREFIX}${username}`, JSON.stringify(cloudData.revisaoStats));
      } catch (e) {}
      return cloudData.revisaoStats;
    }
  } catch (err) {
    console.warn('[Supabase Cloud] Erro ao buscar histórico de revisão:', err?.message || err);
  }

  return localStats;
}

export async function saveRevisaoStats(username, revisaoStats) {
  try {
    localStorage.setItem(`${REVISAO_STORAGE_PREFIX}${username || 'anon'}`, JSON.stringify(revisaoStats));
  } catch (e) {}

  if (!username) return { success: false, error: 'Usuário não autenticado' };

  try {
    await upsertCloudData(username, { revisaoStats });
    return { success: true };
  } catch (err) {
    console.error('[Supabase Cloud] Erro ao salvar revisão:', err?.message || err);
    return { success: false, error: err?.message || String(err) };
  }
}

/**
 * Load Financial Plan for travel directly from Supabase Cloud
 */
export async function loadFinancePlan(username) {
  try {
    const cloudData = await fetchCloudRow(username);

    if (cloudData?.finance) {
      const fin = { ...cloudData.finance };
      if (!fin.roundTripDistanceKm) {
        fin.roundTripDistanceKm = 1274;
      }
      localStorage.setItem(`${FINANCE_STORAGE_PREFIX}${username}`, JSON.stringify(fin));
      return fin;
    }
  } catch (err) {
    console.warn('[Supabase Cloud] Erro ao buscar financeiro:', err?.message || err);
  }

  try {
    const cached = localStorage.getItem(`${FINANCE_STORAGE_PREFIX}${username}`);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed) {
        if (!parsed.roundTripDistanceKm) {
          parsed.roundTripDistanceKm = 1274;
        }
        return parsed;
      }
    }
  } catch (e) {}

  return null;
}

/**
 * Save Financial Plan for travel directly to Supabase Cloud
 */
export async function saveFinancePlan(username, financeData) {
  try {
    localStorage.setItem(`${FINANCE_STORAGE_PREFIX}${username}`, JSON.stringify(financeData));
  } catch (e) {}

  try {
    await upsertCloudData(username, { finance: financeData });
    return { success: true };
  } catch (err) {
    console.error('[Supabase Cloud] Erro ao salvar financeiro:', err?.message || err);
    return { success: false, error: err?.message || String(err) };
  }
}

export function getCloudConfig() {
  return {
    provider: 'supabase',
    supabase: {
      url: SUPABASE_URL,
      anonKey: SUPABASE_ANON_KEY,
      table: TABLE_NAME
    }
  };
}

export function saveCloudConfig() {
  return true;
}
