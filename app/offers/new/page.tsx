import Link from "next/link";
import { AppHeader } from "@/app/components/app-header";
import { upsertOfferAction } from "@/app/actions";
import { requireUser } from "@/lib/auth";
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

export default async function OfferFormPage({ searchParams }: PageProps) {
  const user = await requireUser();
  const existingOffer = await prisma.boostOffer.findUnique({
    where: { userId: user.id },
  });
  const params = searchParams ? await searchParams : undefined;
  const error = pickMessage(params?.error);

  return (
    <main className="page-shell flex-1">
      <AppHeader />

      <section className="glass-card p-6 md:p-8">
        <h1 className="hero-title text-4xl">
          {existingOffer ? "Редактировать анкету" : "Создать анкету"}
        </h1>
        <p className="mt-2 text-sm text-zinc-200">
          Имя в карточке подтягивается из профиля автоматически: {user.name}
        </p>

        {error ? (
          <p className="mt-4 rounded-lg border border-rose-300/60 bg-rose-400/10 px-3 py-2 text-sm text-rose-100">
            {error}
          </p>
        ) : null}

        <form action={upsertOfferAction} className="mt-5 flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-sm text-zinc-200">Описание</span>
            <textarea
              name="description"
              required
              minLength={10}
              maxLength={1000}
              defaultValue={existingOffer?.description ?? ""}
              className="min-h-28 rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm text-zinc-200">MMR / звание</span>
            <input
              name="mmr"
              required
              maxLength={120}
              defaultValue={existingOffer?.mmr ?? ""}
              placeholder="Например: 7800 MMR, Immortal"
              className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm text-zinc-200">Стоимость буста (₽)</span>
            <input
              name="price"
              type="number"
              min={1}
              required
              defaultValue={existingOffer?.price ?? undefined}
              className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm text-zinc-200">Ссылка для связи</span>
            <input
              name="contactUrl"
              type="url"
              required
              defaultValue={existingOffer?.contactUrl ?? ""}
              placeholder="https://t.me/your_nickname"
              className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
            />
          </label>

          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="submit"
              className="accent-button rounded-lg px-4 py-2"
            >
              {existingOffer ? "Сохранить изменения" : "Опубликовать анкету"}
            </button>
            <Link href="/offers" className="ghost-button rounded-lg px-4 py-2">
              Отмена
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
