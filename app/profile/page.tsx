import Link from "next/link";
import { AppHeader } from "@/app/components/app-header";
import { updateProfileAction } from "@/app/actions";
import { requireUser } from "@/lib/auth";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function pickMessage(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) {
    return value[0] ?? null;
  }

  return value ?? null;
}

export default async function ProfilePage({ searchParams }: PageProps) {
  const user = await requireUser();
  const params = searchParams ? await searchParams : undefined;
  const error = pickMessage(params?.error);
  const success = pickMessage(params?.success);

  return (
    <main className="page-shell flex-1">
      <AppHeader />

      <section className="glass-card p-6 md:p-8">
        <h1 className="hero-title text-4xl">Профиль</h1>
        <p className="mt-2 text-sm text-zinc-200">
          Здесь можно поменять ваш ник. Этот ник отображается в анкете бустера.
        </p>

        {error ? (
          <p className="mt-4 rounded-lg border border-rose-300/60 bg-rose-400/10 px-3 py-2 text-sm text-rose-100">
            {error}
          </p>
        ) : null}

        {success ? (
          <p className="mt-4 rounded-lg border border-emerald-300/60 bg-emerald-400/10 px-3 py-2 text-sm text-emerald-100">
            {success}
          </p>
        ) : null}

        <form action={updateProfileAction} className="mt-5 flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-sm text-zinc-200">Ник</span>
            <input
              name="name"
              required
              minLength={2}
              maxLength={40}
              defaultValue={user.name}
              className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm text-zinc-200">Email</span>
            <input
              value={user.email}
              disabled
              className="cursor-not-allowed rounded-lg border border-white/15 bg-black/10 px-3 py-2 text-sm text-zinc-400 outline-none"
            />
          </label>

          <div className="mt-2 flex flex-wrap gap-2">
            <button type="submit" className="accent-button rounded-lg px-4 py-2">
              Сохранить ник
            </button>
            <Link href="/offers" className="ghost-button rounded-lg px-4 py-2">
              К анкетам
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
