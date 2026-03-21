import Image from "next/image";
import Link from "next/link";
import { LandingEffects } from "@/app/components/landing-effects";
import { getCurrentUser } from "@/lib/auth";

type ServiceCard = {
  title: string;
  points: string[];
  badge: string;
};

type ReviewCard = {
  name: string;
  rank: string;
  text: string;
};

type StepCard = {
  step: string;
  title: string;
  text: string;
};

const services: ServiceCard[] = [
  {
    title: "MMR Буст",
    points: ["До 12k+ MMR", "Полная безопасность", "Быстрое выполнение"],
    badge: "MMR",
  },
  {
    title: "Победы подряд",
    points: ["Любое количество побед", "Любой ранг", "Стабильный темп"],
    badge: "PW",
  },
  {
    title: "Калибровка",
    points: [
      "Полная калибровка",
      "Максимально высокий ранг",
      "Прозрачный процесс",
    ],
    badge: "KB",
  },
  {
    title: "Снятие Low Priority",
    points: ["Удаление LP", "Честная цена", "Оперативное завершение"],
    badge: "LP",
  },
  {
    title: "Персональный коучинг",
    points: ["Разбор реплеев", "План развития", "Личный фидбек"],
    badge: "COACH",
  },
  {
    title: "Токены ролей",
    points: ["Меньше очереди", "Приоритет по ролям", "Моментальный старт"],
    badge: "RQT",
  },
];

const reviews: ReviewCard[] = [
  {
    name: "Алексей, Ancient 5",
    rank: "4.9/5",
    text: "Поднял аккаунт с Legend 3 до Ancient 5 за 2 дня. Бустер был на связи весь процесс.",
  },
  {
    name: "Михаил, Divine 2",
    rank: "5.0/5",
    text: "Кроме буста получил разбор ошибок и рекомендации по пулу героев.",
  },
  {
    name: "Сара, Immortal",
    rank: "5.0/5",
    text: "Все четко, безопасно и без задержек. Коммуникация на каждом этапе.",
  },
  {
    name: "Павел, Ancient 3",
    rank: "4.8/5",
    text: "Поддержка отвечала быстро, заказ сделали даже раньше обещанного срока.",
  },
  {
    name: "Илья, Divine 4",
    rank: "5.0/5",
    text: "Понравился темп и прозрачные отчеты по прогрессу после каждой сессии.",
  },
  {
    name: "Никита, Legend 5",
    rank: "4.9/5",
    text: "Сначала сомневался, но все прошло спокойно и без лишних вопросов.",
  },
  {
    name: "Марк, Ancient 2",
    rank: "4.8/5",
    text: "Хорошая коммуникация, бустер всегда был на связи в оговоренное время.",
  },
  {
    name: "Кирилл, Immortal",
    rank: "5.0/5",
    text: "Дуо-буст помог не только поднять рейтинг, но и подтянуть макро-игру.",
  },
  {
    name: "Влад, Divine 1",
    rank: "4.9/5",
    text: "Все условия соблюдены, результат получил в согласованные сроки.",
  },
  {
    name: "Роман, Ancient 4",
    rank: "5.0/5",
    text: "Адекватные цены и сильные игроки в анкетах, выбрал быстро.",
  },
  {
    name: "Егор, Legend 4",
    rank: "4.8/5",
    text: "Поддержка подробно объяснила процесс, поэтому стартовал без стресса.",
  },
  {
    name: "Денис, Divine 3",
    rank: "5.0/5",
    text: "Качественный сервис: от первого контакта до финального результата.",
  },
];

const marqueeReviews: ReviewCard[] = [...reviews, ...reviews];

const stats = [
  {
    value: "100+",
    label: "довольных клиентов",
    note: "Игроки из разных регионов",
  },
  {
    value: "100%",
    label: "успешных заказов",
    note: "Стабильное выполнение целей",
  },
  {
    value: "5/5",
    label: "средняя оценка",
    note: "На основе отзывов пользователей",
  },
  { value: "24/7", label: "поддержка", note: "Помощь в любое время" },
];

const howItWorks: StepCard[] = [
  {
    step: "1",
    title: "Выберите услугу",
    text: "Определите формат буста и удобный для вас темп выполнения.",
  },
  {
    step: "2",
    title: "Подберите анкету",
    text: "Смотрите MMR, стоимость, описание и сразу переходите к контакту.",
  },
  {
    step: "3",
    title: "Следите за прогрессом",
    text: "Получайте обновления напрямую в Telegram или Discord.",
  },
  {
    step: "4",
    title: "Заберите результат",
    text: "Получите нужный ранг и продолжайте игру на новом уровне.",
  },
];

const trustBadges = [
  "Моментальная обработка заказа",
  "Проверенные PRO бустеры",
  "Гарантии по результату",
  "Защита и конфиденциальность",
];

const quickProfiles = [
  { name: "RazorKing", mmr: "8200 MMR", rate: "от 590 руб." },
  { name: "LunaRush", mmr: "7400 MMR", rate: "от 430 руб." },
];

export default async function Home() {
  const user = await getCurrentUser();
  const becomeBoosterHref = user ? "/offers/new" : "/register";
  const findBoosterHref = user ? "/offers" : "/register";
  const accountHref = user ? "/offers" : "/login";
  const accountLabel = user ? "Кабинет" : "Войти";

  return (
    <main className="landing-root">
      <div className="landing-cursor-glow" aria-hidden="true" />
      <section id="home" className="landing-hero-zone">
        <div className="landing-container">
          <header
            className="landing-topbar reveal"
            style={{ animationDelay: "40ms" }}
          >
            <p className="landing-brand">dota2boost.ru</p>

            <nav className="landing-nav">
              <a href="#home">Главная</a>
              <a href="#services">Услуги</a>
              <a href="#reviews">Отзывы</a>
              <a href="#contacts">Контакты</a>
              <a href="#faq">Вопросы</a>
            </nav>

            <Link href={accountHref} className="landing-login-btn">
              {accountLabel}
            </Link>
          </header>

          <div className="landing-hero-grid">
            <article
              className="landing-hero-copy reveal"
              style={{ animationDelay: "120ms" }}
            >
              <p className="landing-kicker w-fit">Буст Dota 2</p>
              <h1 className="landing-main-title">
                Прокачай рейтинг
                <br />
                быстро и безопасно
              </h1>
              <p className="landing-main-subtitle">
                Ищите бустера по анкете, MMR и стоимости. Общайтесь напрямую
                через Telegram или Discord без посредников.
              </p>

              <div className="landing-hero-actions">
                <Link href={findBoosterHref} className="landing-primary-btn">
                  Начать буст
                </Link>
                <Link
                  href={becomeBoosterHref}
                  className="landing-secondary-btn"
                >
                  Стать бустером
                </Link>
              </div>
            </article>

            <aside
              className="landing-hero-visual reveal"
              style={{ animationDelay: "180ms" }}
            >
              <div className="landing-hero-image-wrap">
                <Image
                  src="/characters/friends.png"
                  alt="Герои Dota 2"
                  fill
                  priority
                  className="landing-hero-image"
                />
              </div>

              <div className="landing-emblem">
                <p className="landing-emblem-rank">Immortal</p>
                <p className="landing-emblem-note">Цель топового ранга</p>
              </div>

              <div className="landing-mini-profiles">
                {quickProfiles.map((profile, index) => (
                  <article
                    key={profile.name}
                    className="landing-mini-card reveal parallax-card"
                    style={{ animationDelay: `${220 + index * 100}ms` }}
                  >
                    <p className="landing-mini-name">{profile.name}</p>
                    <p className="landing-mini-mmr">{profile.mmr}</p>
                    <p className="landing-mini-rate">{profile.rate}</p>
                  </article>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="services" className="landing-section">
        <div className="landing-container">
          <h2
            className="landing-heading reveal"
            style={{ animationDelay: "60ms" }}
          >
            Услуги
          </h2>

          <div className="landing-service-grid">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="landing-service-card reveal parallax-card"
                style={{ animationDelay: `${100 + index * 80}ms` }}
              >
                <div className="landing-service-head">
                  <h3>{service.title}</h3>
                  <span>{service.badge}</span>
                </div>
                <ul>
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <button
                  className="landing-arrow-btn"
                  type="button"
                  aria-label="Открыть услугу"
                >
                  &rarr;
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-highlight">
        <div className="landing-container">
          <article
            className="landing-highlight-card reveal"
            style={{ animationDelay: "80ms" }}
          >
            <div className="landing-highlight-layout">
              <div>
                <h2>Найми лучших для буста MMR</h2>
                <p>
                  Бустите ранг Dota 2 с опытными игроками высокого MMR.
                  Прозрачная система анкет, безопасный процесс и прямой контакт
                  с исполнителем.
                </p>
                <div className="landing-highlight-points">
                  <div className="reveal" style={{ animationDelay: "140ms" }}>
                    <strong>14k MMR профи</strong>
                    <span>Только сильные исполнители</span>
                  </div>
                  <div className="reveal" style={{ animationDelay: "200ms" }}>
                    <strong>Безопасные сессии</strong>
                    <span>Приоритет конфиденциальности</span>
                  </div>
                  <div className="reveal" style={{ animationDelay: "260ms" }}>
                    <strong>Обновления в процессе</strong>
                    <span>Прогресс по заказу в реальном времени</span>
                  </div>
                  <div className="reveal" style={{ animationDelay: "320ms" }}>
                    <strong>Быстрая поддержка</strong>
                    <span>Помогаем на каждом этапе</span>
                  </div>
                </div>
              </div>

              <div className="landing-highlight-image-wrap">
                <Image
                  src="/characters/sf.png"
                  alt="Shadow Fiend"
                  fill
                  className="landing-highlight-image"
                />
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="reviews" className="landing-section">
        <div className="landing-container">
          <p
            className="landing-reviews-pill reveal"
            style={{ animationDelay: "60ms" }}
          >
            Отзывы клиентов
          </p>
          <h2
            className="landing-reviews-title reveal"
            style={{ animationDelay: "120ms" }}
          >
            Что говорят игроки
          </h2>
          <p
            className="landing-reviews-sub reveal"
            style={{ animationDelay: "180ms" }}
          >
            Реальные отзывы пользователей, которые уже подняли MMR через нашу
            платформу.
          </p>

          <div
            className="landing-reviews-marquee reveal"
            style={{ animationDelay: "220ms" }}
          >
            <div className="landing-reviews-track">
              {marqueeReviews.map((review, index) => (
                <article
                  key={review.name + "-" + index}
                  className="landing-review-card landing-review-card-marquee"
                  aria-hidden={index >= reviews.length}
                >
                  <div className="landing-review-head">
                    <p>{review.name}</p>
                    <span>{review.rank}</span>
                  </div>
                  <p>{review.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="landing-section">
        <div className="landing-container">
          <div className="landing-stats-grid">
            {stats.map((stat, index) => (
              <article
                key={stat.label}
                className="landing-stat-card reveal parallax-card"
                style={{ animationDelay: `${80 + index * 80}ms` }}
              >
                <p className="landing-stat-value">{stat.value}</p>
                <p className="landing-stat-label">{stat.label}</p>
                <p className="landing-stat-note">{stat.note}</p>
              </article>
            ))}
          </div>

          <div id="faq" className="landing-how-block">
            <h2
              className="landing-heading reveal"
              style={{ animationDelay: "140ms" }}
            >
              Как это работает
            </h2>
            <div className="landing-how-grid">
              {howItWorks.map((item, index) => (
                <article
                  key={item.step}
                  className="landing-step-card reveal parallax-card"
                  style={{ animationDelay: `${200 + index * 80}ms` }}
                >
                  <span>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <div className="landing-trust-badges">
              {trustBadges.map((badge, index) => (
                <p
                  key={badge}
                  className="landing-trust-badge reveal parallax-card"
                  style={{ animationDelay: `${280 + index * 80}ms` }}
                >
                  {badge}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="landing-cta-zone">
        <div className="landing-container">
          <div
            className="landing-cta-card reveal"
            style={{ animationDelay: "80ms" }}
          >
            <div className="landing-cta-content">
              <p className="landing-cta-kicker">Запуск за 2 минуты</p>
              <h2>Готов поднять MMR уже сегодня?</h2>
              <p className="landing-cta-text">
                Выберите услугу, найдите подходящего бустера и начните заказ без
                лишних шагов.
              </p>
              <div className="landing-cta-items">
                <span>MMR буст</span>
                <span>Победы подряд</span>
                <span>Калибровка</span>
                <span>Снятие LP</span>
              </div>
            </div>

            <div className="landing-cta-actions">
              <Link href={findBoosterHref} className="landing-primary-btn">
                Смотреть анкеты
              </Link>
              <Link href={becomeBoosterHref} className="landing-secondary-btn">
                Стать бустером
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer id="contacts" className="landing-footer">
        <div className="landing-container">
          <div className="landing-footer-grid">
            <article className="reveal" style={{ animationDelay: "80ms" }}>
              <p className="landing-brand">dota2boost.ru</p>
              <p className="landing-footer-note">
                Dota 2 - зарегистрированный товарный знак Valve. Сайт работает
                как независимая площадка анкет бустеров.
              </p>
            </article>

            <article className="reveal" style={{ animationDelay: "140ms" }}>
              <p className="landing-footer-title">Навигация</p>
              <div className="landing-footer-links">
                <a href="#home">Главная</a>
                <a href="#services">Услуги</a>
                <a href="#reviews">Отзывы</a>
                <a href="#contacts">Контакты</a>
              </div>
            </article>

            <article className="reveal" style={{ animationDelay: "200ms" }}>
              <p className="landing-footer-title">Компания</p>
              <p className="landing-footer-contact">
                Email: support@dota2boost.ru
              </p>
              <p className="landing-footer-contact">
                Telegram: @dota2boost_support
              </p>
              <p className="landing-footer-contact">Discord: dota2boost.ru</p>
              <p className="landing-footer-contact">ООО Dota2Boost</p>
            </article>
          </div>

          <div
            className="landing-helpbar reveal"
            style={{ animationDelay: "260ms" }}
          >
            <p>Нужна помощь?</p>
            <p>admin@dota2boost.ru</p>
          </div>

          <div
            className="landing-copyright reveal"
            style={{ animationDelay: "320ms" }}
          >
            <p>(c) 2026. Все права защищены.</p>
            <p>Политика конфиденциальности</p>
            <p>Пользовательское соглашение</p>
          </div>
        </div>
      </footer>

      <LandingEffects />
    </main>
  );
}
