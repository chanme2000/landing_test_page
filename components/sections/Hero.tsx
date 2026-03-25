import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { ArrowRight, Layers, Layout, MousePointer2, Palette } from "lucide-react";
import { submitEmailToSheet } from "@/lib/googleSheet";
import { submitEmailToSupabase } from "@/lib/supabase";

export default function Hero() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    const [sheetResult, supabaseResult] = await Promise.all([
      submitEmailToSheet(email),
      submitEmailToSupabase(email),
    ]);
    setIsSubmitting(false);

    if (sheetResult.success || supabaseResult.success) {
      alert('신청이 완료되었습니다!');
      setEmail("");
    } else {
      alert('신청 중 오류가 발생했습니다. 다시 시도해주세요.');
    }
  };

  return (
    <section className="relative flex flex-col items-center justify-center py-32 md:py-48 px-4 text-center overflow-hidden">
      {/* Floating Icons */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }} 
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-[15%] md:left-[25%] text-pink-500"
      >
        <Layout size={48} strokeWidth={1.5} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 25, 0], rotate: [0, -15, 0] }} 
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 right-[10%] md:right-[20%] text-blue-500"
      >
        <Layers size={56} strokeWidth={1.5} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }} 
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 left-[20%] md:left-[30%] text-purple-500"
      >
        <Palette size={40} strokeWidth={1.5} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 30, 0], rotate: [0, 20, 0] }} 
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-1/3 right-[15%] md:right-[25%] text-orange-500"
      >
        <MousePointer2 size={64} strokeWidth={1.5} />
      </motion.div>

      <Badge variant="outline" className="mb-8 px-4 py-1.5 rounded-full border-border text-sm font-medium tracking-wide uppercase">
        2026년 10월 15-16일 • 샌프란시스코
      </Badge>
      <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-extrabold tracking-tighter leading-[1.1] md:leading-[1] mb-8 z-10">
        UI/UX<br />레벨업
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 z-10">
        차세대 디지털 경험을 구축하고자 하는 프로덕트 디자이너, 개발자 및 크리에이터를 위해 설계된 이틀간의 집중 세미나입니다.
      </p>
      <form 
        className="flex w-full max-w-md items-center rounded-full border border-input bg-background p-1.5 z-10 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 ring-offset-background" 
        onSubmit={handleSubmit}
      >
        <input 
          type="email" 
          placeholder="이메일 주소를 입력하세요" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 bg-transparent px-4 py-2 text-base md:text-lg placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          required
          disabled={isSubmitting}
        />
        <Button 
          type="submit" 
          size="lg" 
          className="rounded-full px-6 md:px-8 h-11 text-base md:text-lg font-semibold shrink-0 group"
          disabled={isSubmitting}
        >
          {isSubmitting ? '신청 중...' : '신청하기'}
          {!isSubmitting && <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />}
        </Button>
      </form>
    </section>
  );
}
