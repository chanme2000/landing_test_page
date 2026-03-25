import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-32 px-4 text-center bg-black text-white">
      <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8">
        레벨업 할 준비가 되셨나요?
      </h2>
      <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
        500명 이상의 디자이너 및 엔지니어와 함께 커리어를 결정지을 이틀간의 학습에 참여하세요. 얼리버드 티켓은 이번 주 금요일에 마감됩니다.
      </p>
      <Button 
        size="lg" 
        className="rounded-full px-10 h-16 text-xl font-bold bg-white text-black hover:bg-gray-200 group"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        신청하기
        <ArrowUp className="ml-2 h-6 w-6 group-hover:-translate-y-1 transition-transform" />
      </Button>
    </section>
  );
}
