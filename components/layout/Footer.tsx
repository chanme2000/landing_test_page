export default function Footer() {
  return (
    <footer className="py-8 px-6 md:px-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
      <div>© 2026 UI/UX 세미나. 모든 권리 보유.</div>
      <div className="flex gap-6">
        <a href="#" className="hover:text-black transition-colors">트위터</a>
        <a href="#" className="hover:text-black transition-colors">링크드인</a>
        <a href="#" className="hover:text-black transition-colors">문의하기</a>
      </div>
    </footer>
  );
}
