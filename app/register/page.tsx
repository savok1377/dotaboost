import Link from "next/link";
import { redirect } from "next/navigation";
import { registerAction } from "@/app/actions";
import { getCurrentUser } from "@/lib/auth";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function pickMessage(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) {
    return value[0] ?? null;
  }

  return value ?? null;
}

export default async function RegisterPage({ searchParams }: PageProps) {
  const user = await getCurrentUser();

  if (user) {
    redirect("/offers");
  }

  const params = searchParams ? await searchParams : undefined;
  const error = pickMessage(params?.error);

  return (
    <main className="page-shell flex flex-1 items-center justify-center">
      <section className="glass-card w-full max-w-lg p-6 md:p-8">
        <h1 className="hero-title text-4xl">Регистрация</h1>
        <p className="mt-2 text-sm text-zinc-200">
          Создайте аккаунт, чтобы публиковать анкету или выбирать бустера.
        </p>

        {error ? (
          <p className="mt-4 rounded-lg border border-rose-300/60 bg-rose-400/10 px-3 py-2 text-sm text-rose-100">
            {error}
          </p>
        ) : null}

        <form action={registerAction} className="mt-5 flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-sm text-zinc-200">Ник</span>
            <input
              name="name"
              required
              minLength={2}
              maxLength={40}
              className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm text-zinc-200">Email</span>
            <input
              name="email"
              type="email"
              required
              className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm text-zinc-200">Пароль</span>
            <input
              name="password"
              type="password"
              required
              minLength={6}
              className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
            />
          </label>

          <button type="submit" className="accent-button mt-2 rounded-lg px-4 py-2">
            Создать аккаунт
          </button>
        </form>

        <Link
          href="/login"
          className="mt-5 block text-sm text-zinc-200 underline-offset-4 hover:underline"
        >
          Уже есть аккаунт? Войти
        </Link>
      </section>
    </main>
  );
}
