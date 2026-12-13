import { Link, createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FsdCounterView } from "@/components/fsd-counter";
import { getFsdCounter } from "@/lib/fsd-counter.functions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/fsd-tracker")({
  loader: async () => {
    const counter = await getFsdCounter();
    return { counter };
  },
  head: () =>
    pageHead({
      title: "FSD Tracker",
      description:
        "FSD Tracker: liczba aktywnych subskrypcji FSD (Supervised) według Tesli oraz żywy licznik kilometrów i mil przejechanych na FSD.",
      path: "/fsd-tracker",
      image: "/img/fsd-2mln-okladka-kabina-1600x900.jpg",
      imageWidth: 1600,
      imageHeight: 900,
    }),
  component: FsdTrackerPage,
});

const linkCls = "font-semibold text-fg underline decoration-accent underline-offset-4";

const Q3_DECK = "https://assets-ir.tesla.com/tesla-contents/IR/TSLA-Q3-2026-Update.pdf";

/** Aktywne subskrypcje FSD na koniec kwartału, mln, z raportów kwartalnych Tesli (Q3 2026 Update, Key Metrics). */
const ACTIVE_FSD = {
  current: { label: "1,74 mln", value: 1.74, quarter: "Q3 2026", asOf: "30 września 2026", published: "21 października 2026" },
  history: [
    { quarter: "Q3 2025", value: 1.04 },
    { quarter: "Q4 2025", value: 1.1 },
    { quarter: "Q1 2026", value: 1.28 },
    { quarter: "Q2 2026", value: 1.48 },
    { quarter: "Q3 2026", value: 1.74 },
  ],
} as const;

function FsdTrackerPage() {
  const { counter } = Route.useLoaderData();
  const top = Math.max(...ACTIVE_FSD.history.map((row) => row.value));

  return (
    <div className="fsd-page relative min-h-screen bg-bg text-fg">
      <div className="relative z-10">
      <SiteHeader />
      <main id="tresc" className="mx-auto max-w-6xl px-5 pb-24 pt-28">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Tesla</p>
        <div className="mt-1.5">
          <h1 className="font-display text-[2.4rem] font-semibold tracking-tight sm:text-[3rem]">FSD Tracker</h1>
          <p className="mt-3 max-w-2xl text-muted">
            Ile aut ma aktywne FSD (Supervised) i ile kilometrów przejechały na nim wszystkie auta. Robotaxi, rejestry i miasta są w{" "}
            <Link to="/robotaxi-tracker" className={linkCls}>Robotaxi Trackerze</Link>.
          </p>
        </div>

        <section className="mt-10 rounded-2xl border border-border bg-bg/75 px-6 py-6 backdrop-blur-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Aktywne FSD</p>
          <div className="mt-3 grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div>
              <p className="font-display text-[3.6rem] font-semibold leading-none tracking-tight tabular-nums sm:text-[4.6rem]">
                {ACTIVE_FSD.current.label}
              </p>
              <p className="mt-3 text-lg">aktywnych subskrypcji FSD</p>
              <p className="mt-1 text-sm text-muted">
                stan na koniec {ACTIVE_FSD.current.quarter}, czyli {ACTIVE_FSD.current.asOf}, o 67% więcej niż rok wcześniej i o około 260 tys. więcej niż w Q2
              </p>
              <p className="mt-4 text-sm">
                Źródło:{" "}
                <a href={Q3_DECK} target="_blank" rel="noopener noreferrer" className={linkCls}>raport Tesli za Q3 2026 (Key Metrics)</a>
                , opublikowany {ACTIVE_FSD.current.published}.
              </p>
            </div>
            <ul aria-label="Aktywne subskrypcje FSD w kolejnych kwartałach" className="space-y-2.5">
              {ACTIVE_FSD.history.map((row) => {
                const last = row.quarter === ACTIVE_FSD.current.quarter;
                return (
                  <li key={row.quarter} className="grid grid-cols-[4.5rem_minmax(0,1fr)_5rem] items-center gap-3 text-sm">
                    <span className="text-muted">{row.quarter}</span>
                    <span className="h-2.5 rounded-full bg-white/10">
                      <span
                        className={"block h-2.5 rounded-full " + (last ? "bg-[var(--fleet-cyber)]" : "bg-[var(--fleet-cyber)]/50")}
                        style={{ width: (row.value / top) * 100 + "%" }}
                      />
                    </span>
                    <span className={"whitespace-nowrap text-right tabular-nums " + (last ? "font-semibold" : "text-muted")}>
                      {new Intl.NumberFormat("pl-PL", { minimumFractionDigits: 2 }).format(row.value)} mln
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="mt-6 max-w-3xl text-sm text-muted">
            Tesla liczy tu zarówno miesięczne subskrypcje, jak i płatności jednorazowe (zakupy FSD), bez okresów próbnych. To nie jest liczba aut, które fizycznie jeżdżą z włączonym FSD w danej chwili. 3 grudnia, na walnym zgromadzeniu, Musk mówił o ponad 1,7 mln płacących klientów FSD (
            <a href="https://www.notateslaapp.com/news/5126/musk-tesla-has-17m-fsd-customers-eu-approval-this-month" target="_blank" rel="noopener noreferrer" className={linkCls}>relacja Not a Tesla App</a>
            ), czyli bez nowszej liczby niż w raporcie. Następną oficjalną liczbę Tesla poda z wynikami za Q4, w styczniu 2027. Prognozę, czy próg 2 mln padnie na Nowy Rok, opisaliśmy w artykule{" "}
            <Link to="/blog/$slug" params={{ slug: "fsd-2-miliony-na-nowy-rok" }} className={linkCls}>2 miliony aktywnych subskrypcji FSD na Nowy Rok?</Link>
          </p>
        </section>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.7fr)]">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight">Mile na FSD</h2>
            <p className="mt-3 max-w-2xl text-muted">
              Kilometry i mile przejechane przez wszystkie auta z włączonym FSD (Supervised). Ziarno licznika Tesli:{" "}
              {warsawStamp(counter.seedEpochMs)}.
              {counter.sourceGeneratedAtMs ? " Plik źródłowy: " + warsawStamp(counter.sourceGeneratedAtMs) + "." : ""}
            </p>
            <div className="mt-8">
              <FsdCounterView counter={counter} part="totals" />
            </div>
          </div>
          <FsdCounterView counter={counter} part="stats" />
        </div>

        <p className="mt-8 max-w-2xl text-sm text-muted">
          Licznik nie czyta każdego auta w tej sekundzie. Tesla bierze stan floty z jednego momentu i dokłada mile w stałym tempie, a sama pisze, że przyrost to średnie tempo floty.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a href={Q3_DECK} target="_blank" rel="noopener noreferrer" className={linkCls}>Źródło subskrypcji: raport Tesli Q3 2026</a>
          <a href="https://www.tesla.com/fsd/safety" target="_blank" rel="noopener noreferrer" className={linkCls}>Źródło mil: tesla.com/fsd/safety</a>
        </p>

        <aside className="mt-10 rounded-2xl border border-border bg-bg/75 px-6 py-5 backdrop-blur-sm">
          <p className="font-display text-xl font-semibold">Szukasz robotaxi?</p>
          <p className="mt-1 text-sm text-muted">
            Auta bez kierowcy w miastach, rejestr Teksasu i Florydy, Cybercab kontra Model Y oraz mile robotaxi są na osobnej stronie.
          </p>
          <Link to="/robotaxi-tracker" className={"mt-3 inline-block text-sm " + linkCls}>Otwórz Robotaxi Tracker →</Link>
        </aside>
      </main>
      <SiteFooter />
      </div>
    </div>
  );
}

function warsawStamp(ms: number) {
  return new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Warsaw",
  }).format(new Date(ms)) + " czasu polskiego";
}
