import Link from "next/link";
import { logoutAction } from "@/app/actions";
import { getCurrentUser } from "@/lib/auth";

export async function AppHeader() {
  const user = await getCurrentUser();
  const isAdmin = user?.role === "ADMIN";

  return (
    <header className="glass-card mb-5 flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
      <div>
        <Link href="/" className="hero-title text-3xl leading-none">
          Dota 2 Boost
        </Link>
        <p className="mt-1 text-sm text-zinc-200">Прокачай себя лучшим способом!</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Link href="/offers" className="ghost-button rounded-lg px-3 py-2 text-sm">
          Все анкеты
        </Link>
        <Link href="/profile" className="ghost-button rounded-lg px-3 py-2 text-sm">
          Профиль
        </Link>
        <Link href="/offers/new" className="ghost-button rounded-lg px-3 py-2 text-sm">
          Моя анкета
        </Link>
        {isAdmin ? (
          <Link href="/admin" className="ghost-button rounded-lg px-3 py-2 text-sm">
            Админ
          </Link>
        ) : null}
        <form action={logoutAction}>
          <button type="submit" className="ghost-button rounded-lg px-3 py-2 text-sm">
            Выйти
          </button>
        </form>
      </div>
    </header>
  );
}
