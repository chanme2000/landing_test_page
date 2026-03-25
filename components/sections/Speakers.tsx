export default function Speakers() {
  return (
    <section id="speakers" className="py-24 px-4 md:px-12 max-w-7xl mx-auto bg-surface rounded-3xl my-12">
      <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16 text-center">업계 최고의 연사진</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {[
          { name: "사라 젠킨스", role: "디자인 디렉터 @ Vercel", img: "/images/speaker_sarah.png" },
          { name: "마커스 첸", role: "리드 UX @ Linear", img: "/images/speaker_marcus.png" },
          { name: "엘레나 로드리게스", role: "디자인 시스템 @ Stripe", img: "/images/speaker_elena.png" },
          { name: "데이비드 킴", role: "프론트엔드 아키텍트 @ Raycast", img: "/images/speaker_david.png" }
        ].map((speaker, i) => (
          <div key={i} className="flex flex-col items-center text-center group">
            <div className="relative w-48 h-48 mb-6 overflow-hidden rounded-full border-4 border-white shadow-xl">
              <img 
                src={speaker.img} 
                alt={speaker.name} 
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="text-2xl font-bold tracking-tight mb-1">{speaker.name}</h3>
            <p className="text-muted-foreground font-medium">{speaker.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
