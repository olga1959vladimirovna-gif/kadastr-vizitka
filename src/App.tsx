import { useState } from "react";
import Topo from "./components/Topo";

const SITE = "https://cadastral-engineer-business-website.vercel.app/";
const PHONE = "+7 (900) 123-45-67";
const PHONE_HREF = "tel:+79001234567";
const EMAIL = "kadastr@volkov-geo.ru";
const NAME = "Андрей Волков";
const ROLE = "Кадастровый инженер";

function Icon({ d, className = "h-5 w-5" }: { d: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={d} />
    </svg>
  );
}

type Contact = { label: string; sub: string; href: string; icon: string };

const contacts: Contact[] = [
  {
    label: "Позвонить",
    sub: PHONE,
    href: PHONE_HREF,
    icon: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  },
  {
    label: "WhatsApp",
    sub: "Написать сообщение",
    href: "https://wa.me/79001234567",
    icon: "M4 20l1.3-4.2A8 8 0 118 19zM9 12l2 2 4-4",
  },
  {
    label: "Telegram",
    sub: "@volkov_kadastr_demo",
    href: "https://t.me/volkov_kadastr_demo",
    icon: "M21 4L3 11l6 2 2 6 3-4 5 4zM9 13l8-6",
  },
  {
    label: "VK",
    sub: "Страница и сообщения",
    href: "https://vk.com/volkov_kadastr_demo",
    icon: "M3 7h3c.4 3 2 5 3 5V7h3v3c1.5-.3 2.5-1.7 3-3h3c-.5 2-1.5 3.3-2.5 4 1 .6 2.3 1.8 3 4h-3c-.6-1.5-1.5-2.3-2.5-2.5V15h-1C6 15 3.5 11 3 7z",
  },
  {
    label: "Почта",
    sub: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: "M3 6h18v12H3zM3 7l9 7 9-7",
  },
];

function useOpenStatus() {
  const d = new Date();
  const day = d.getDay();
  const h = d.getHours() + d.getMinutes() / 60;
  const open = day >= 1 && day <= 5 && h >= 9 && h < 18;
  return {
    open,
    text: open ? "Сейчас открыто · до 18:00" : day === 6 ? "Суббота — по записи" : "Закрыто · Пн–Пт 9:00–18:00",
  };
}

function downloadVCard() {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:Волков Андрей (демо)",
    `TITLE:${ROLE}`,
    "TEL;TYPE=CELL:+79001234567",
    `EMAIL:${EMAIL}`,
    `URL:${SITE}`,
    "ADR:;;г. Ваш город, ул. Центральная, 15, офис 204;;;;",
    "NOTE:Демо-визитка для портфолио. Все данные вымышлены.",
    "END:VCARD",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([vcard], { type: "text/vcard;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "volkov-kadastr-demo.vcf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [pinned, setPinned] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const status = useOpenStatus();

  const activeLabel = hovered ?? pinned;
  const active = contacts.find((c) => c.label === activeLabel) ?? null;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(SITE);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = SITE;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: `${NAME} — ${ROLE}`, text: "Кадастровый инженер: межевание, техплан, вынос границ", url: SITE });
        return;
      } catch {
        return;
      }
    }
    await copyLink();
    setShared(true);
    window.setTimeout(() => setShared(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-ink text-paper">
      <Topo className="pointer-events-none fixed inset-0 h-full w-full text-paper/[0.05]" />

      <main className="relative mx-auto w-full max-w-[400px] px-5 py-6 sm:py-10">
        {/* Демо-плашка */}
        <div className="mb-4 flex items-center gap-2.5 rounded-xl border border-sig/30 bg-sig/10 px-3.5 py-2.5">
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sig text-[11px] font-extrabold text-white">!</span>
          <p className="text-[11px] leading-snug text-paper/80">
            <strong className="text-paper">Демо-визитка.</strong> Все данные вымышлены.
          </p>
        </div>

        {/* Визитка */}
        <div className="rounded-3xl border border-paper/10 bg-ink-2/80 p-5 text-center shadow-2xl sm:p-6">
          <div className="relative mx-auto h-20 w-20">
            <div className="grid h-20 w-20 place-items-center rounded-full border-2 border-dashed border-paper/25 bg-paper/[0.05] font-display text-xl text-sig">
              АВ
            </div>
            <span
              className={`absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-ink-2 ${status.open ? "bg-emerald-400" : "bg-paper/30"}`}
              title={status.text}
            />
          </div>

          <h1 className="mt-3 font-display text-xl">{NAME}</h1>
          <p className="mt-0.5 text-sm font-semibold text-sig">{ROLE}</p>
          <p className="mt-1 text-xs text-paper/55">г. Ваш город и область · выезд на участок</p>

          <div
            className={`mx-auto mt-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-bold ${
              status.open ? "bg-emerald-400/10 text-emerald-300" : "bg-paper/5 text-paper/60"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${status.open ? "animate-pulse bg-emerald-400" : "bg-paper/40"}`} />
            {status.text}
          </div>

          {/* Сайт */}
          <div className="mt-5 space-y-2.5 text-left">
            <a
              href={SITE}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl bg-sig p-3.5 text-white shadow-lg shadow-sig/30 transition hover:-translate-y-0.5 hover:bg-paper hover:text-ink"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/20">
                <Icon d="M12 3c-4 2-4 16 0 18M12 3c4 2 4 16 0 18M3 12h18M12 3a9 9 0 100 18 9 9 0 000-18z" className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-extrabold">Подробно на сайте</span>
                <span className="block truncate text-xs opacity-80">Услуги, цены, этапы, вопросы</span>
              </span>
              <span className="text-lg font-bold" aria-hidden>→</span>
            </a>
            <a
              href={`${SITE}#contact`}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-paper/12 bg-paper/[0.04] p-3.5 transition hover:-translate-y-0.5 hover:border-sig hover:bg-paper/[0.07]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sig/15 text-sig transition group-hover:bg-sig group-hover:text-white">
                <Icon d="M4 20l1.3-4.2A8 8 0 118 19zM9 9c0 3 3 6 6 6l1.5-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z" className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-extrabold">Оставить заявку</span>
                <span className="block truncate text-xs text-paper/55">Отвечу в течение часа</span>
              </span>
              <span className="text-paper/30 transition group-hover:translate-x-1 group-hover:text-sig" aria-hidden>→</span>
            </a>
          </div>

          {/* Связаться — только кнопочки */}
          <div className="mt-5 border-t border-paper/10 pt-4 text-left">
            <h2 className="mb-3 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-paper/50">Связаться</h2>
            <div className="flex justify-center gap-2.5" onMouseLeave={() => setHovered(null)}>
              {contacts.map((c) => {
                const isActive = activeLabel === c.label;
                return (
                  <button
                    key={c.label}
                    type="button"
                    aria-label={c.label}
                    title={c.label}
                    onMouseEnter={() => setHovered(c.label)}
                    onFocus={() => setHovered(c.label)}
                    onBlur={() => setHovered(null)}
                    onClick={() => setPinned(pinned === c.label ? null : c.label)}
                    className={`grid h-12 w-12 place-items-center rounded-full border transition ${
                      isActive
                        ? "border-sig bg-sig text-white shadow-lg shadow-sig/30"
                        : "border-paper/15 bg-paper/[0.04] text-paper/75 hover:border-sig hover:text-sig"
                    }`}
                  >
                    <Icon d={c.icon} className="h-5 w-5" />
                  </button>
                );
              })}
            </div>

            {/* Всплывающее пояснение */}
            <div className="mt-3 min-h-[76px] rounded-2xl border border-paper/12 bg-paper/[0.04] p-3.5">
              {active ? (
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sig/15 text-sig">
                    <Icon d={active.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-sm font-extrabold">
                      {active.label}
                      <span className="rounded-full border border-paper/20 px-1.5 py-px text-[9px] font-bold uppercase tracking-wider text-paper/50">
                        демо
                      </span>
                    </span>
                    <span className="block truncate text-xs text-paper/55">{active.sub}</span>
                  </span>
                  <a
                    href={active.href}
                    target={active.href.startsWith("http") ? "_blank" : undefined}
                    rel={active.href.startsWith("http") ? "noreferrer" : undefined}
                    className="shrink-0 rounded-full bg-sig px-4 py-2 text-xs font-bold text-white transition hover:bg-paper hover:text-ink"
                  >
                    Открыть
                  </a>
                </div>
              ) : (
                <p className="flex h-[48px] items-center justify-center text-center text-xs text-paper/45">
                  Нажмите на значок, чтобы увидеть пояснение
                </p>
              )}
            </div>
          </div>

          {/* Три кнопки */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="group relative">
              <div className="pointer-events-none absolute bottom-full left-0 z-10 mb-2 w-60 translate-y-1 rounded-xl bg-paper p-3 text-left text-ink opacity-0 shadow-xl transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100" role="tooltip">
                <p className="text-xs font-extrabold">Что это?</p>
                <p className="mt-1 text-xs leading-relaxed text-ink/70">
                  Файл контакта (.vcf). Телефон предложит сохранить его в контакты: имя, телефон, почта и сайт — в один клик.
                </p>
                <span className="absolute -bottom-1.5 left-8 h-3 w-3 rotate-45 bg-paper" aria-hidden />
              </div>
              <button
                onClick={downloadVCard}
                aria-describedby="vcard-tip"
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-paper/15 bg-paper/[0.04] px-2 py-3 text-[13px] font-bold transition hover:border-sig hover:text-sig"
              >
                <Icon d="M12 4v11M7 11l5 5 5-5M4 20h16" className="h-4 w-4" />
                vCard в телефон
              </button>
            </div>
            <button
              onClick={share}
              className="flex items-center justify-center gap-2 rounded-2xl border border-paper/15 bg-paper/[0.04] px-2 py-3 text-[13px] font-bold transition hover:border-sig hover:text-sig"
            >
              <Icon d="M12 15V4M8 8l4-4 4 4M5 12v7h14v-7" className="h-4 w-4" />
              {shared ? "Скопировано!" : "Поделиться"}
            </button>
          </div>
          <button
            onClick={copyLink}
            className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-2xl bg-paper/[0.04] px-3 py-2.5 text-xs font-semibold text-paper/60 transition hover:text-sig"
          >
            <Icon d="M10 14a5 5 0 007 0l3-3a5 5 0 00-7-7l-1.5 1.5M14 10a5 5 0 00-7 0l-3 3a5 5 0 007 7l1.5-1.5" className="h-4 w-4" />
            {copied ? "Ссылка скопирована ✓" : "Скопировать ссылку на сайт"}
          </button>
        </div>

        {/* Подвал */}
        <footer className="mt-5 text-center text-[11px] leading-relaxed text-paper/45">
          <p>© {new Date().getFullYear()} Демо-визитка для портфолио. Все данные вымышлены.</p>
        </footer>
      </main>
    </div>
  );
}
