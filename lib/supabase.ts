import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Supabase registrations 테이블에 이메일을 저장합니다.
 *
 * 사전 준비 - Supabase SQL Editor에서 아래 쿼리 실행:
 *
 * CREATE TABLE registrations (
 *   id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 *   email text NOT NULL UNIQUE,
 *   created_at timestamptz DEFAULT now()
 * );
 *
 * ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;
 *
 * CREATE POLICY "Anyone can insert" ON registrations
 *   FOR INSERT WITH CHECK (true);
 */
// ── Auth ──────────────────────────────────────────────
export const signUp = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({ email, password });
  return { data, error };
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { data, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getSession = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  return session;
};

// ── Registrations ─────────────────────────────────────
export const submitEmailToSupabase = async (email: string) => {
  if (!supabaseUrl || supabaseUrl === "YOUR_SUPABASE_PROJECT_URL") {
    console.warn("Supabase URL이 설정되지 않았습니다.");
    return { success: false, error: "Supabase 미설정" };
  }

  const { error } = await supabase
    .from("registrations")
    .insert({ email });

  if (error) {
    // 중복 이메일은 에러로 처리하지 않음
    if (error.code === "23505") {
      return { success: true, duplicate: true };
    }
    console.error("Supabase 저장 오류:", error);
    return { success: false, error: error.message };
  }

  return { success: true };
};
