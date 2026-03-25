import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

export default function Schedule() {
  return (
    <section id="schedule" className="py-24 px-4 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">프로그램 일정</h2>
          <p className="text-muted-foreground text-lg">이틀간의 집중적인 실무 학습.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="rounded-2xl border-border shadow-none transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <CardHeader>
            <Badge className="w-fit mb-4 bg-black text-white hover:bg-black/90">1일차 • 오전</Badge>
            <CardTitle className="text-2xl">디자인 시스템 & 토큰</CardTitle>
            <CardDescription className="text-base">기반 다지기</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">디자인 토큰, 변수 및 시맨틱 네이밍 규칙을 사용하여 처음부터 확장 가능한 디자인 시스템을 설계하는 방법을 배웁니다.</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /><span className="text-sm font-medium">토큰 아키텍처</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /><span className="text-sm font-medium">피그마 변수 심층 분석</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /><span className="text-sm font-medium">개발자 핸드오프</span></li>
            </ul>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border shadow-none transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <CardHeader>
            <Badge className="w-fit mb-4 bg-black text-white hover:bg-black/90">1일차 • 오후</Badge>
            <CardTitle className="text-2xl">인터랙션 & 모션</CardTitle>
            <CardDescription className="text-base">UI에 생명 불어넣기</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">마이크로 인터랙션과 공간 전환의 기술을 마스터하세요. 사용성을 방해하지 않고 향상시키기 위해 애니메이션을 언제 사용해야 하는지 알아봅니다.</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /><span className="text-sm font-medium">애니메이션 원칙</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /><span className="text-sm font-medium">Framer Motion 기초</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /><span className="text-sm font-medium">성능 최적화</span></li>
            </ul>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border shadow-none transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <CardHeader>
            <Badge className="w-fit mb-4 bg-black text-white hover:bg-black/90">2일차 • 종일</Badge>
            <CardTitle className="text-2xl">컴포넌트 엔지니어링</CardTitle>
            <CardDescription className="text-base">디자인에서 코드로</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">디자인과 엔지니어링 사이의 간극을 좁혀보세요. React, Tailwind CSS 및 Radix를 사용하여 접근성 높은 헤드리스 UI 컴포넌트를 구축합니다.</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /><span className="text-sm font-medium">헤드리스 UI 패턴</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /><span className="text-sm font-medium">접근성(a11y) 최우선</span></li>
              <li className="flex items-start gap-3"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /><span className="text-sm font-medium">커스텀 shadcn/ui 구축</span></li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
