import Link from "next/link";
import { notFound } from "next/navigation";
import { AppHeader } from "@/app/components/app-header";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function OfferDetailsPage({ params }: PageProps) {
  const user = await requireUser();
  const { id } = await params;
  const offer = await prisma.boostOffer.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          name: true,
        },
      },
    },
  });

  if (!offer) {
    notFound();
  }

  const isOwner = offer.userId === user.id;

  return (
    <main className="page-shell flex-1">
      <AppHeader />

      <article className="glass-card p-6 md:p-8">
        <p className="text-xs uppercase tracking-wide text-zinc-300">Игрок</p>
        <h1 className="hero-title mt-2 text-5xl">{offer.user.name}</h1>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-wide text-zinc-300">
              MMR / Звание
            </p>
            <p className="mt-1 text-lg">{offer.mmr}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-zinc-300">
              Стоимость
            </p>
            <p className="mt-1 text-lg font-semibold">{offer.price} ₽</p>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-xs uppercase tracking-wide text-zinc-300">
            Описание
          </p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-zinc-100">
            {offer.description}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          <a
            href={offer.contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="accent-button rounded-lg px-4 py-2"
          >
            Связаться
          </a>
          {isOwner ? (
            <Link
              href="/offers/new"
              className="ghost-button rounded-lg px-4 py-2"
            >
              Редактировать анкету
            </Link>
          ) : null}
          <Link href="/offers" className="ghost-button rounded-lg px-4 py-2">
            Назад к списку
          </Link>
        </div>
      </article>
    </main>
  );
}
