import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase, signOut } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // 현재 세션 확인
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // 로그인/로그아웃 상태 변화 감지
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md flex items-center justify-between px-6 py-4 md:px-12 border-b border-border/40 transition-colors">
      <Link to="/" className="font-bold text-xl tracking-tighter">UI/UX SEMINAR</Link>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        <a href="#schedule" className="hover:text-primary/70 transition-colors">일정</a>
        <a href="#speakers" className="hover:text-primary/70 transition-colors">연사</a>
        <a href="#audience" className="hover:text-primary/70 transition-colors">참가 대상</a>
      </div>
      <div className="flex items-center gap-3">
        {user ? (
          <>
            <span className="hidden md:block text-sm text-muted-foreground truncate max-w-[180px]">
              {user.email}
            </span>
            <Button
              variant="outline"
              className="rounded-full px-5 font-semibold"
              onClick={handleSignOut}
            >
              로그아웃
            </Button>
          </>
        ) : (
          <Button asChild variant="ghost" className="rounded-full px-5 font-semibold">
            <Link to="/login">로그인</Link>
          </Button>
        )}
        <Button className="rounded-full px-6 font-semibold">티켓 구매</Button>
      </div>
    </nav>
  );
}
