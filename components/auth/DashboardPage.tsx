import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getSession, signOut } from "@/lib/supabase";
import type { Session } from "@supabase/supabase-js";
import { LogOut, User } from "lucide-react";

export default function DashboardPage() {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSession().then((s) => {
      if (!s) {
        navigate("/login");
      } else {
        setSession(s);
      }
      setLoading(false);
    });
  }, [navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-6 py-4 border-b border-border/40 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl tracking-tighter hover:opacity-70 transition-opacity">
          UI/UX SEMINAR
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground flex items-center gap-2">
            <User className="h-4 w-4" />
            {session?.user.email}
          </span>
          <Button variant="outline" size="sm" className="rounded-full" onClick={handleSignOut}>
            <LogOut className="h-4 w-4 mr-2" />
            로그아웃
          </Button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-4">대시보드</h1>
          <p className="text-muted-foreground mb-8">로그인에 성공했습니다. 환영합니다!</p>
          <Button asChild className="rounded-full px-8">
            <Link to="/">랜딩 페이지로 돌아가기</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
