import { adminUpdateUserAction, adminUpsertOfferAction } from "@/app/actions";
import { AppHeader } from "@/app/components/app-header";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function pickMessage(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) {
    return value[0] ?? null;
  }

  return value ?? null;
}

export default async function AdminPage({ searchParams }: PageProps) {
  await requireAdmin();
  const params = searchParams ? await searchParams : undefined;
  const error = pickMessage(params?.error);
  const success = pickMessage(params?.success);

  const users = await prisma.user.findMany({
    orderBy: {
      createdAt: "asc",
    },
    include: {
      offer: {
        select: {
          description: true,
          mmr: true,
          price: true,
          contactUrl: true,
        },
      },
    },
  });

  return (
    <main className="page-shell flex-1">
      <AppHeader />

      <section className="glass-card p-6 md:p-8">
        <h1 className="hero-title text-4xl">Админ панель</h1>
        <p className="mt-2 text-sm text-zinc-200">
          Управление пользователями и анкетами бустеров. Доступ только у роли ADMIN.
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
      </section>

      <section className="mt-5 space-y-4">
        {users.map((user) => (
          <article key={user.id} className="glass-card p-6 md:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="hero-title text-3xl">{user.name}</h2>
              <p className="text-xs uppercase tracking-wide text-zinc-300">Роль: {user.role}</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <form action={adminUpdateUserAction} className="flex flex-col gap-3">
                <input type="hidden" name="userId" value={user.id} />
                <h3 className="text-base font-semibold text-zinc-100">Профиль пользователя</h3>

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
                    name="email"
                    required
                    type="email"
                    defaultValue={user.email}
                    className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
                  />
                </label>

                <button type="submit" className="accent-button mt-1 rounded-lg px-4 py-2">
                  Сохранить пользователя
                </button>
              </form>

              <form action={adminUpsertOfferAction} className="flex flex-col gap-3">
                <input type="hidden" name="userId" value={user.id} />
                <h3 className="text-base font-semibold text-zinc-100">Анкета бустера</h3>

                <label className="flex flex-col gap-1">
                  <span className="text-sm text-zinc-200">Описание</span>
                  <textarea
                    name="description"
                    required
                    minLength={10}
                    maxLength={1000}
                    defaultValue={user.offer?.description ?? ""}
                    className="min-h-28 rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-sm text-zinc-200">MMR / звание</span>
                  <input
                    name="mmr"
                    required
                    maxLength={120}
                    defaultValue={user.offer?.mmr ?? ""}
                    className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-sm text-zinc-200">Стоимость (₽)</span>
                  <input
                    name="price"
                    type="number"
                    min={1}
                    required
                    defaultValue={user.offer?.price ?? undefined}
                    className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-sm text-zinc-200">Ссылка для связи</span>
                  <input
                    name="contactUrl"
                    type="url"
                    required
                    defaultValue={user.offer?.contactUrl ?? ""}
                    placeholder="https://t.me/username"
                    className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
                  />
                </label>

                <button type="submit" className="accent-button mt-1 rounded-lg px-4 py-2">
                  {user.offer ? "Сохранить анкету" : "Создать анкету"}
                </button>
              </form>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
