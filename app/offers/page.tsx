import Link from "next/link";
import { AppHeader } from "@/app/components/app-header";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function pickValue(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) {
    return value[0] ?? null;
  }

  return value ?? null;
}

function parseFilterNumber(value: string | null): number | null {
  if (!value) {
    return null;
  }

  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed) || parsed < 0) {
    return null;
  }

  return parsed;
}

function extractMmrValue(mmrText: string): number | null {
  const normalized = mmrText.toLowerCase().replace(/\s+/g, "");
  const kMatch = normalized.match(/(\d+(?:[.,]\d+)?)k/);

  if (kMatch?.[1]) {
    const base = Number.parseFloat(kMatch[1].replace(",", "."));
    if (!Number.isNaN(base)) {
      return Math.round(base * 1000);
    }
  }

  const digitMatch = normalized.match(/\d+/);
  if (!digitMatch?.[0]) {
    return null;
  }

  const parsed = Number.parseInt(digitMatch[0], 10);
  return Number.isNaN(parsed) ? null : parsed;
}

export default async function OffersPage({ searchParams }: PageProps) {
  const user = await requireUser();
  const params = searchParams ? await searchParams : undefined;

  const priceFrom = parseFilterNumber(pickValue(params?.priceFrom));
  const priceTo = parseFilterNumber(pickValue(params?.priceTo));
  const mmrFrom = parseFilterNumber(pickValue(params?.mmrFrom));
  const mmrTo = parseFilterNumber(pickValue(params?.mmrTo));
  const hasActiveFilters =
    priceFrom !== null || priceTo !== null || mmrFrom !== null || mmrTo !== null;

  const priceFilter: { gte?: number; lte?: number } = {};
  if (priceFrom !== null) {
    priceFilter.gte = priceFrom;
  }
  if (priceTo !== null) {
    priceFilter.lte = priceTo;
  }

  const [ownOffer, offers] = await Promise.all([
    prisma.boostOffer.findUnique({
      where: { userId: user.id },
      select: {
        id: true,
        mmr: true,
        price: true,
      },
    }),
    prisma.boostOffer.findMany({
      where:
        priceFrom !== null || priceTo !== null
          ? {
              price: priceFilter,
            }
          : undefined,
      orderBy: {
        createdAt: "desc",
      },
      include: {
        user: {
          select: {
            name: true,
          },
        },
      },
    }),
  ]);

  const filteredOffers = offers.filter((offer) => {
    const numericMmr = extractMmrValue(offer.mmr);

    if (mmrFrom !== null && (numericMmr === null || numericMmr < mmrFrom)) {
      return false;
    }

    if (mmrTo !== null && (numericMmr === null || numericMmr > mmrTo)) {
      return false;
    }

    return true;
  });

  return (
    <main className="flex-1 w-full px-4 py-6 md:px-8 md:py-8">
      <AppHeader />

      <section className="glass-card mb-6 grid gap-4 p-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-xs uppercase tracking-wide text-zinc-300">Мой профиль</p>
          <h1 className="hero-title mt-2 text-4xl">Панель бустера</h1>
          {ownOffer ? (
            <p className="mt-2 text-sm text-zinc-200">
              Анкета активна: {ownOffer.mmr}, от {ownOffer.price} ₽
            </p>
          ) : (
            <p className="mt-2 text-sm text-zinc-200">
              У вас пока нет анкеты. Создайте профиль, чтобы получать заказы.
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {ownOffer ? (
            <>
              <Link
                href={`/offers/${ownOffer.id}`}
                className="accent-button rounded-lg px-4 py-2"
              >
                Перейти в профиль
              </Link>
              <Link href="/offers/new" className="ghost-button rounded-lg px-4 py-2">
                Редактировать
              </Link>
            </>
          ) : (
            <Link href="/offers/new" className="accent-button rounded-lg px-4 py-2">
              Создать профиль
            </Link>
          )}
        </div>
      </section>

      <section>
        <h2 className="hero-title mb-4 text-4xl">Анкеты бустеров</h2>

        <div className="grid items-start gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="glass-card p-4 lg:sticky lg:top-4">
            <h3 className="text-base font-semibold">Фильтры</h3>
            <form className="mt-4 flex flex-col gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wide text-zinc-300">Цена от (₽)</span>
                <input
                  name="priceFrom"
                  type="number"
                  min={0}
                  defaultValue={priceFrom ?? ""}
                  className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wide text-zinc-300">Цена до (₽)</span>
                <input
                  name="priceTo"
                  type="number"
                  min={0}
                  defaultValue={priceTo ?? ""}
                  className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wide text-zinc-300">MMR от</span>
                <input
                  name="mmrFrom"
                  type="number"
                  min={0}
                  defaultValue={mmrFrom ?? ""}
                  className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wide text-zinc-300">MMR до</span>
                <input
                  name="mmrTo"
                  type="number"
                  min={0}
                  defaultValue={mmrTo ?? ""}
                  className="rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm outline-none focus:border-orange-300"
                />
              </label>

              <button type="submit" className="accent-button mt-1 rounded-lg px-4 py-2">
                Применить
              </button>
              <Link href="/offers" className="ghost-button rounded-lg px-4 py-2 text-center">
                Сбросить
              </Link>
            </form>
          </aside>

          <div>
            {filteredOffers.length === 0 ? (
              <section className="glass-card p-6 text-center">
                <h3 className="hero-title text-3xl">
                  {hasActiveFilters ? "Ничего не найдено" : "Анкет пока нет"}
                </h3>
                <p className="mt-2 text-sm text-zinc-200">
                  {hasActiveFilters
                    ? "Измените диапазоны цены/MMR или сбросьте фильтры."
                    : "Создайте первую анкету и начните принимать заказы."}
                </p>
                {hasActiveFilters ? (
                  <Link
                    href="/offers"
                    className="ghost-button mt-4 inline-block rounded-lg px-4 py-2"
                  >
                    Сбросить фильтры
                  </Link>
                ) : (
                  <Link
                    href="/offers/new"
                    className="accent-button mt-4 inline-block rounded-lg px-4 py-2"
                  >
                    Создать анкету
                  </Link>
                )}
              </section>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredOffers.map((offer) => (
                  <Link
                    key={offer.id}
                    href={`/offers/${offer.id}`}
                    className="glass-card flex min-h-52 flex-col p-4 transition-colors hover:border-white/40"
                  >
                    <p className="text-xs uppercase tracking-wide text-zinc-300">Игрок</p>
                    <h3 className="mt-1 text-xl font-semibold">{offer.user.name}</h3>

                    <p className="mt-3 text-xs uppercase tracking-wide text-zinc-300">
                      MMR / звание
                    </p>
                    <p className="text-sm">{offer.mmr}</p>

                    <p className="mt-3 text-xs uppercase tracking-wide text-zinc-300">Стоимость</p>
                    <p className="text-base font-semibold">{offer.price} ₽</p>

                    <p className="mt-4 line-clamp-4 text-sm text-zinc-100/90">
                      {offer.description}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
