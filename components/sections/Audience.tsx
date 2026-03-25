import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, MonitorSmartphone, PenTool, Type, Zap } from "lucide-react";

export default function Audience() {
  return (
    <section id="audience" className="py-24 px-4 md:px-12 max-w-7xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16 text-center">참가 대상</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
        <Card className="rounded-2xl border-border shadow-none transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:row-span-2 flex flex-col">
          <CardHeader>
            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-4">
              <PenTool size={24} />
            </div>
            <CardTitle className="text-2xl">프로덕트 디자이너</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <p className="text-muted-foreground mb-8">시각 디자인 기술을 향상시키고 대규모 프로덕트에서 쉽게 확장할 수 있는 시스템을 만드는 방법을 배워보세요.</p>
            <div className="mt-auto space-y-4">
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <CheckCircle2 className="h-5 w-5 text-black shrink-0" />
                <span className="font-medium">오토 레이아웃 마스터</span>
              </div>
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <CheckCircle2 className="h-5 w-5 text-black shrink-0" />
                <span className="font-medium">고급 프로토타이핑</span>
              </div>
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <CheckCircle2 className="h-5 w-5 text-black shrink-0" />
                <span className="font-medium">디자인 토큰 관리</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border shadow-none transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <CardHeader>
            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-4">
              <MonitorSmartphone size={24} />
            </div>
            <CardTitle className="text-2xl">프론트엔드 엔지니어</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">구현을 픽셀 퍼펙트하고 완성도 높게 만들어 줄 디자인 원칙을 배워보세요.</p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <CheckCircle2 className="h-5 w-5 text-black shrink-0" />
                <span className="font-medium">CSS 아키텍처</span>
              </div>
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <CheckCircle2 className="h-5 w-5 text-black shrink-0" />
                <span className="font-medium">접근성 높은 컴포넌트</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border shadow-none transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:row-span-2 flex flex-col">
          <CardHeader>
            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-4">
              <Type size={24} />
            </div>
            <CardTitle className="text-2xl">UX 라이터</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <p className="text-muted-foreground mb-8">카피가 컴포넌트 디자인과 어떻게 통합되는지, 확장 가능한 인터페이스를 위해 콘텐츠를 어떻게 구성하는지 이해합니다.</p>
            <div className="mt-auto space-y-4">
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <CheckCircle2 className="h-5 w-5 text-black shrink-0" />
                <span className="font-medium">마이크로카피 패턴</span>
              </div>
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <CheckCircle2 className="h-5 w-5 text-black shrink-0" />
                <span className="font-medium">콘텐츠 모델링</span>
              </div>
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <CheckCircle2 className="h-5 w-5 text-black shrink-0" />
                <span className="font-medium">현지화 전략</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border shadow-none transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <CardHeader>
            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-4">
              <Zap size={24} />
            </div>
            <CardTitle className="text-2xl">창업자 & PM</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">디자인 주도 프로덕트 개발을 이끌기 위한 어휘와 프레임워크를 얻어가세요.</p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <CheckCircle2 className="h-5 w-5 text-black shrink-0" />
                <span className="font-medium">디자인 ROI</span>
              </div>
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <CheckCircle2 className="h-5 w-5 text-black shrink-0" />
                <span className="font-medium">디자인 팀 채용</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
