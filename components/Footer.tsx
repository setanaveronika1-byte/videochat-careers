export default function Footer() {
  return (
    <footer className="mt-16 py-8 border-t">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-600">
        <p>© {new Date().getFullYear()} VideoChat Careers. Усі права захищено.</p>
        <p>
          18+ | Робота дистанційна. Зв’яжіться з нами у Telegram після подачі заявки.
        </p>
      </div>
    </footer>
  );
}
