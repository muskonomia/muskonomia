import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FsdCounterView } from "@/components/fsd-counter";
import { getFsdCounter } from "@/lib/fsd-counter.functions";
import { getRobotaxiFleet, type RobotaxiCityBar, type TexasRegistry, type TexasTeslaFleet } from "@/lib/robotaxi-fleet.functions";
import { TexasFleetChart } from "@/components/texas-fleet-chart";
import { formatMiles, milesToKm } from "@/lib/fsd-counter";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/fsd-tracker")({
  loader: async () => {
    const [counter, fleet] = await Promise.all([getFsdCounter(), getRobotaxiFleet()]);
    return { counter, fleet };
  },
  head: () =>
    pageHead({
      title: "FSD Tracker",
      description:
        "Rejestr robotaxi Tesli w Teksasie: Cybercab i Model Y z TxDMV, oraz kilometry przejechane na FSD.",
      path: "/fsd-tracker",
      image: "/img/fsd-tracker-cybercab.jpg",
      imageWidth: 1468,
      imageHeight: 1258,
    }),
  component: FsdTrackerPage,
});

function FsdTrackerPage() {
  const { counter, fleet } = Route.useLoaderData();
  const unsupervised = fleet.cities.filter((row) => row.mode === "unsupervised");
  const supervised = fleet.cities.filter((row) => row.mode === "supervised");

  return (
    <div className="fsd-page relative min-h-screen bg-bg text-fg">
      <div className="relative z-10">
      <SiteHeader />
      <main id="tresc" className="mx-auto max-w-6xl px-5 pb-24 pt-28">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Tesla</p>
        <div className="mt-1.5">
          <h1 className="font-display text-[2.4rem] font-semibold tracking-tight sm:text-[3rem]">FSD Tracker</h1>
          <p className="mt-3 max-w-2xl text-muted">
            Robotaxi w miastach całych Stanów, rejestr robotaxi w Teksasie i na Florydzie oraz mile przejechane na FSD.
          </p>
        </div>
        {fleet.ok ? (
          <div className="mt-8 grid gap-12 lg:grid-cols-2">
            <CityBars
              title="Bez kierowcy"
              note={`Miasta, w których robotaxi jeździ unsupervised. Odczyt robotaxitracker.com: ${warsawStamp(fleet.asOfMs)}.`}
              rows={unsupervised}
            />
            <CityBars
              title="Z kierowcą"
              note={`Miasta, w których robotaxi jedzie supervised, z człowiekiem na pokładzie. Odczyt robotaxitracker.com: ${warsawStamp(fleet.asOfMs)}.`}
              rows={supervised}
            />
          </div>
        ) : (
          <p className="mt-8 text-sm text-muted">Wykresy miast chwilowo niedostępne.</p>
        )}
        <div className="mt-8">
          <UnsupervisedCard
            count={fleet.ok ? fleet.teslaUnsupervised : null}
            modelY={fleet.ok ? fleet.teslaModelYUnsupervised : null}
            cybercab={fleet.ok ? fleet.teslaCybercabUnsupervised : null}
            registry={fleet.teslaTexas}
            asOfMs={fleet.asOfMs}
          />
        </div>
        <TexasFleetChart fleet={fleet.teslaTexas} />
        <RegistryTable registry={fleet.registry} />
        <FloridaRegistry texas={fleet.teslaTexas} />
        <div className="mt-16 grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.7fr)]">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight">Mile na FSD</h2>
            <p className="mt-3 max-w-2xl text-muted">
              Kilometry i mile przejechane przez wszystkie auta z włączonym FSD (Supervised). Ziarno licznika Tesli:{" "}
              {warsawStamp(counter.seedEpochMs)}.
              {counter.sourceGeneratedAtMs
                ? ` Plik źródłowy: ${warsawStamp(counter.sourceGeneratedAtMs)}.`
                : ""}
            </p>
            <div className="mt-8">
              <FsdCounterView counter={counter} part="totals" />
            </div>
          </div>
          <FsdCounterView counter={counter} part="stats" />
        </div>
        <RobotaxiMiles />
        <p className="mt-8 max-w-2xl text-sm text-muted">
          Licznik nie czyta każdego auta w tej sekundzie. Tesla bierze stan floty z jednego momentu i dokłada mile w
          stałym tempie. Sama pisze, że przyrost to średnie tempo floty i że liczba może nie obejmować wzrostu floty
          ani darmowych okresów próbnych.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a
            href="https://www.tesla.com/robotaxi/safety"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-fg underline decoration-accent underline-offset-4"
          >
            Źródło mil Robotaxi: tesla.com/robotaxi/safety
          </a>
          <a
            href="https://www.tesla.com/robotaxi"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-fg underline decoration-accent underline-offset-4"
          >
            Miasta Robotaxi: tesla.com/robotaxi
          </a>
          <a
            href="https://www.tesla.com/fsd/safety"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-fg underline decoration-accent underline-offset-4"
          >
            Źródło mil: tesla.com/fsd/safety
          </a>
          <a
            href="https://txmccs.txdmv.gov/truckstop/search"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-fg underline decoration-accent underline-offset-4"
          >
            Źródło rejestru: TxDMV
          </a>
          <a
            href="https://robotaxitracker.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-fg underline decoration-accent underline-offset-4"
          >
            Źródło floty: robotaxitracker.com
          </a>
        </p>
      </main>
      <SiteFooter />
      </div>
    </div>
  );
}

function RegistryTable({ registry }: { registry: TexasRegistry | null }) {
  if (!registry?.rows.length) {
    return <p className="mt-14 text-sm text-muted">Rejestr Teksasu chwilowo niedostępny.</p>;
  }
  const total = registry.rows.reduce((sum, row) => sum + row.count, 0);
  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-border bg-bg/75 backdrop-blur-sm">
      <div className="px-6 pt-5">
        <h2 className="font-display text-3xl font-semibold tracking-tight">Rejestr Teksasu</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Auta wpisane do rejestru TxDMV. To pozwolenie na przewozy, nie liczba aut widzianych na ulicy.
        </p>
      </div>
      <table className="mt-4 w-full text-sm">
        <thead>
          <tr className="text-left text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            <th className="px-6 py-2 font-semibold">Operator</th>
            <th className="px-6 py-2 font-semibold">Model</th>
            <th className="px-6 py-2 text-right font-semibold">W rejestrze</th>
          </tr>
        </thead>
        <tbody>
          {registry.rows.map((row) => (
            <tr key={`${row.provider}-${row.model}`} className="border-t border-border/70">
              <td className="px-6 py-2.5">{row.provider}</td>
              <td className="px-6 py-2.5">{row.model}</td>
              <td className="px-6 py-2.5 text-right tabular-nums">{formatMiles(row.count)}</td>
            </tr>
          ))}
          <tr className="border-t border-border font-semibold">
            <td className="px-6 py-3" colSpan={2}>
              Razem
            </td>
            <td className="px-6 py-3 text-right tabular-nums">{formatMiles(total)}</td>
          </tr>
        </tbody>
      </table>
      <p className="px-6 py-4 text-sm text-muted">Stan rejestru: {registryWhen(registry.generatedAt)}.</p>
    </section>
  );
}

function FloridaRegistry({ texas: live }: { texas: TexasTeslaFleet | null }) {
  const texasCybercab = live?.cybercab ?? 1_561;
  const texasModelY = live?.modelY ?? 734;
  const florida = FLORIDA_REGISTRY.cybercab + FLORIDA_REGISTRY.modelY;
  const texas = texasCybercab + texasModelY;
  const rows = [
    { state: "Teksas", cybercab: texasCybercab, modelY: texasModelY, total: texas },
    { state: "Floryda", cybercab: FLORIDA_REGISTRY.cybercab, modelY: FLORIDA_REGISTRY.modelY, total: florida },
  ];
  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-border bg-bg/75 backdrop-blur-sm">
      <div className="px-6 pt-5">
        <h2 className="font-display text-3xl font-semibold tracking-tight">Rejestr Florydy i suma obu stanów</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Auta Tesli wpisane do rejestru Florydy, według danych Florida DHSMV z wniosku o dostęp do informacji
          publicznej z {FLORIDA_REGISTRY.asOf}. W przeciwieństwie do rejestru
          TxDMV te liczby nie odświeżają się same. Na 12 grudnia robotaxitracker.com nadal podaje dla Florydy 589 aut,
          więc nowszego odczytu nie ma. Zestawienie podał{" "}
          <a
            href="https://x.com/SawyerMerritt/status/2131072935544623383"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-fg underline decoration-accent underline-offset-4"
          >
            Sawyer Merritt na X
          </a>
          .
        </p>
      </div>
      <table className="mt-4 w-full text-sm">
        <thead>
          <tr className="text-left text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            <th className="px-6 py-2 font-semibold">Stan</th>
            <th className="px-6 py-2 text-right font-semibold">Cybercab</th>
            <th className="px-6 py-2 text-right font-semibold">Model Y</th>
            <th className="px-6 py-2 text-right font-semibold">W rejestrze</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.state} className="border-t border-border/70">
              <td className="px-6 py-2.5">{row.state}</td>
              <td className="px-6 py-2.5 text-right tabular-nums">{formatMiles(row.cybercab)}</td>
              <td className="px-6 py-2.5 text-right tabular-nums">{formatMiles(row.modelY)}</td>
              <td className="px-6 py-2.5 text-right tabular-nums">{formatMiles(row.total)}</td>
            </tr>
          ))}
          <tr className="border-t border-border font-semibold">
            <td className="px-6 py-3">Razem</td>
            <td className="px-6 py-3 text-right tabular-nums">
              {formatMiles(texasCybercab + FLORIDA_REGISTRY.cybercab)}
            </td>
            <td className="px-6 py-3 text-right tabular-nums">
              {formatMiles(texasModelY + FLORIDA_REGISTRY.modelY)}
            </td>
            <td className="px-6 py-3 text-right tabular-nums">{formatMiles(texas + florida)}</td>
          </tr>
        </tbody>
      </table>
      <p className="px-6 py-4 text-sm text-muted">
        Liczby z Teksasu w tej tabeli to bieżący stan rejestru TxDMV z tabeli powyżej. Wpis w rejestrze to pozwolenie
        na przewozy, nie liczba aut na ulicy.
      </p>
      <p className="px-6 pb-4 text-sm text-muted">
        Miami: na imprezie startowej 10 grudnia Eric Earley z Tesli powiedział, że w aktywnej flocie jest około 200
        Cybercabów, a 11 grudnia miało dojść około 100 kolejnych, razem około 300 (relacja{" "}
        <a
          href="https://x.com/SawyerMerritt/status/2131172877269348369"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-fg underline decoration-accent underline-offset-4"
        >
          Sawyera Merritta
        </a>
        ). Tesla nie opublikowała własnej liczby floty w Miami, a doniesienia o setce kolejnych aut nie są jeszcze
        potwierdzone.
      </p>
    </section>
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

function registryWhen(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "brak daty";
  return warsawStamp(date.getTime());
}

function UnsupervisedCard({
  count,
  modelY,
  cybercab,
  registry,
  asOfMs,
}: {
  count: number | null;
  modelY: number | null;
  cybercab: number | null;
  registry: TexasTeslaFleet | null;
  asOfMs: number;
}) {
  const split =
    count !== null && modelY !== null && cybercab !== null
      ? `${formatMiles(count)} aut widzianych bez kierowcy: ${formatMiles(modelY)} Model Y i ${formatMiles(cybercab)} Cybercab`
      : "aut widzianych bez kierowcy";
  return (
    <aside className="rounded-2xl border border-border bg-bg/75 px-6 py-5 text-left backdrop-blur-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Tesla Robotaxi</p>
      <p className="mt-2 font-display text-4xl font-semibold leading-none tracking-tight tabular-nums sm:text-5xl">
        {count === null ? "—" : formatMiles(count)}
      </p>
      <p className="mt-2 text-muted">{split}</p>
      <p className="mt-1 max-w-md text-sm text-muted">
        {registry
          ? `W rejestrze TxDMV jest ${formatMiles(registry.total)} aut (${formatMiles(registry.cybercab)} Cybercab, ${formatMiles(registry.modelY)} Model Y). W tym kafelku są auta widziane w ruchu bez kierowcy. `
          : "To nie jest rejestr TxDMV. W tym kafelku są auta widziane w ruchu bez kierowcy. "}
        Odczyt {warsawStamp(asOfMs)}.
      </p>
    </aside>
  );
}

function CityBars({
  title,
  note,
  rows,
}: {
  title: string;
  note: string;
  rows: RobotaxiCityBar[];
}) {
  const max = Math.max(...rows.map((row) => row.inService), 1);
  const hasTesla = rows.some((row) => row.provider === "Tesla");
  const hasWaymo = rows.some((row) => row.provider === "Waymo");
  const hasOther = rows.some((row) => row.provider !== "Tesla" && row.provider !== "Waymo");
  return (
    <section>
      <h2 className="font-display text-3xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 text-sm text-muted">{note}</p>
      {rows.length ? (
        <>
          <ul aria-label="Legenda kolorów" className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted">
            {hasTesla ? (
              <>
                <li className="flex items-center gap-2">
                  <i aria-hidden className="inline-block h-2.5 w-4 rounded-full bg-[var(--fleet-cyber)]" /> Cybercab
                </li>
                <li className="flex items-center gap-2">
                  <i aria-hidden className="inline-block h-2.5 w-4 rounded-full bg-[var(--fleet-model)]" /> Model Y
                </li>
              </>
            ) : null}
            {hasWaymo ? (
              <li className="flex items-center gap-2">
                <i aria-hidden className="inline-block h-2.5 w-4 rounded-full bg-sky-400" /> Waymo
              </li>
            ) : null}
            {hasOther ? (
              <li className="flex items-center gap-2">
                <i aria-hidden className="inline-block h-2.5 w-4 rounded-full bg-white" /> inni operatorzy
              </li>
            ) : null}
          </ul>
          <ul className="mt-4 space-y-3">
            {rows.map((row) => {
              const tesla = row.provider === "Tesla";
              const cybercab = tesla ? Math.min(row.cybercab ?? 0, row.inService) : 0;
              const modelY = row.inService - cybercab;
              const cyberPct = row.inService ? Math.round((cybercab / row.inService) * 100) : 0;
              const modelPct = row.inService ? 100 - cyberPct : 0;
              const split =
                tesla && row.inService
                  ? cybercab > 0
                    ? formatMiles(cybercab) + " Cybercab (" + cyberPct + "%) · " + formatMiles(modelY) + " Model Y (" + modelPct + "%)"
                    : formatMiles(modelY) + " Model Y (100%)"
                  : null;
              return (
                <li key={row.mode + "-" + row.provider + "-" + row.city}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="min-w-0">
                      {row.city} <span className="text-muted">{row.provider}</span>
                      {split ? <span className="text-muted"> · {split}</span> : null}
                    </span>
                    <span className="tabular-nums">{formatMiles(row.inService)}</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-white/10">
                    {tesla ? (
                      <div
                        className="flex h-2 overflow-hidden rounded-full"
                        style={{ width: (row.inService / max) * 100 + "%" }}
                        role="img"
                        aria-label={
                          row.city + " Tesla: " + formatMiles(row.inService) + " aut, " + (split ?? "")
                        }
                      >
                        {cybercab > 0 ? (
                          <div className="h-2 bg-[var(--fleet-cyber)]" style={{ width: (cybercab / row.inService) * 100 + "%" }} />
                        ) : null}
                        {modelY > 0 ? (
                          <div className="h-2 bg-[var(--fleet-model)]" style={{ width: (modelY / row.inService) * 100 + "%" }} />
                        ) : null}
                      </div>
                    ) : (
                      <div
                        className={"h-2 rounded-full " + barColor(row.provider)}
                        style={{ width: (row.inService / max) * 100 + "%" }}
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <p className="mt-4 text-sm text-muted">Brak miast w tym trybie.</p>
      )}
    </section>
  );
}

function barColor(provider: string) {
  if (provider === "Waymo") return "bg-sky-400";
  return "bg-white";
}

const ROBOTAXI_LIVE = {
  miles: 12_370_313,
  asOf: "12 grudnia 2026",
} as const;

const FLORIDA_REGISTRY = {
  cybercab: 215,
  modelY: 374,
  asOf: "10 grudnia 2026",
} as const;

const ROBOTAXI_MILES = {
  from: "22 stycznia 2026",
  asOf: "18 października 2026",
  cities: [
    { city: "Austin", region: "Teksas", miles: 2_118_015 },
    { city: "Dallas", region: "Teksas", miles: 608_130 },
    { city: "Houston", region: "Teksas", miles: 225_964 },
    { city: "Miami", region: "Floryda", miles: 46_262 },
    { city: "Orlando", region: "Floryda", miles: 61_053 },
    { city: "Tampa", region: "Floryda", miles: 53_117 },
  ],
  dark: 862_000,
  rain: 113_000,
  rush: 575_000,
  next: ["Las Vegas", "Jacksonville", "Phoenix"],
  openWithoutMiles: [
    { city: "Fort Worth", region: "Teksas" },
    { city: "San Antonio", region: "Teksas" },
  ],
} as const;

const CITY_BANDS = ["#1E4A5F", "#23697A", "#2F8F94", "#4FBFB5", "#8EE3D0", "#CFF7EC"];

function RobotaxiMiles() {
  const total = ROBOTAXI_MILES.cities.reduce((sum, row) => sum + row.miles, 0);
  const texas = ROBOTAXI_MILES.cities.filter((row) => row.region === "Teksas").reduce((sum, row) => sum + row.miles, 0);

  return (
    <section className="mt-14 rounded-2xl border border-border bg-bg/75 px-6 py-6 backdrop-blur-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Robotaxi bez nadzoru</p>
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">
        Mile przejechane autonomicznie
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Żywy licznik Tesli. Szacunek w tempie floty, jak w stopce strony Tesli. Stan na {ROBOTAXI_LIVE.asOf}.
      </p>
      <p className="mt-6 font-display text-4xl font-semibold leading-none tracking-tight tabular-nums sm:text-5xl">
        {formatMiles(ROBOTAXI_LIVE.miles)}
      </p>
      <p className="mt-2 text-muted">mil · {formatMiles(milesToKm(ROBOTAXI_LIVE.miles))} km</p>

      <div className="mt-10 border-t border-border/70 pt-8">
      <h2 className="font-display text-3xl font-semibold tracking-tight">Mile po miastach</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Stan z raportu Tesli, od {ROBOTAXI_MILES.from} do {ROBOTAXI_MILES.asOf}. To odczyt z tabeli miast, nie z żywej
        liczby powyżej.
      </p>
      <p className="mt-6 font-display text-4xl font-semibold leading-none tracking-tight tabular-nums sm:text-5xl">
        {formatMiles(total)}
      </p>
      <p className="mt-2 text-muted">mil · {formatMiles(milesToKm(total))} km</p>

      <div className="mt-6 flex h-4 overflow-hidden rounded-full" aria-hidden>
        {ROBOTAXI_MILES.cities.map((row, i) => (
          <div key={row.city} style={{ width: `${(row.miles / total) * 100}%`, background: CITY_BANDS[i] }} />
        ))}
      </div>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Pasma na wykresie Tesli to te miasta, ułożone narastająco od Q1 do Q4. Krzywa jest płaska do lata i ostro
        rośnie w czwartym kwartale. Tesla nie podała liczb na koniec kwartałów, więc krzywej nie odrysowujemy.
        Austin to {share(ROBOTAXI_MILES.cities[0].miles, total)} całości, Teksas {share(texas, total)}.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight">Lokalizacje</h3>
          <ul className="mt-4">
            {ROBOTAXI_MILES.cities.map((row) => (
              <li key={row.city} className="flex items-baseline justify-between gap-4 border-t border-border/70 py-2.5 text-sm">
                <span>
                  {row.city} <span className="text-muted">{row.region}</span>
                </span>
                <span className="tabular-nums">
                  {formatMiles(row.miles)} mil
                  <span className="ml-2 text-muted">{share(row.miles, total)}</span>
                </span>
              </li>
            ))}
            {ROBOTAXI_MILES.openWithoutMiles.map((row) => (
              <li key={row.city} className="flex items-baseline justify-between gap-4 border-t border-border/70 py-2.5 text-sm">
                <span>
                  {row.city} <span className="text-muted">{row.region}</span>
                </span>
                <span className="text-muted">bez osobnego przebiegu</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            Fort Worth i San Antonio są na liście miast z jazdami. Tesla nie podaje ich osobnego przebiegu w tabeli
            mil (stan na 18.10.2026). Fort Worth od 3 listopada 2026, od 6:00 czasu lokalnego (
            <a
              href="https://x.com/robotaxi/status/2117128711761985656"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-fg underline decoration-accent underline-offset-4"
            >
              wpis @robotaxi
            </a>
            ). San Antonio od 9 listopada, od 5:00 (
            <a
              href="https://x.com/robotaxi/status/2119678179963187564"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-fg underline decoration-accent underline-offset-4"
            >
              wpis @robotaxi
            </a>
            ). Od 12 listopada usługa jeździ całą dobę w każdym mieście, w którym działa (
            <a
              href="https://x.com/robotaxi/status/2120736143566344324"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-fg underline decoration-accent underline-offset-4"
            >
              wpis @robotaxi
            </a>
            ).
          </p>
        </div>
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight">W tych samych milach</h3>
          <p className="mt-2 text-sm text-muted">Stan z raportu Tesli, 18 października 2026. Nowszego raportu nie ma.</p>
          <ul className="mt-4 space-y-3 text-sm">
            <Condition label="Ranni" value="0" note="Tesla liczy kontakt z winy Robotaxi" />
            <Condition label="Odpalone poduszki" value="0" note="także zero" />
            <Condition label="Piesi i rowerzyści" value="0" note="żadnego potrącenia z winy Robotaxi" />
            <Condition label="Po zmroku" value={`${formatMiles(ROBOTAXI_MILES.dark)} mil`} note={share(ROBOTAXI_MILES.dark, total)} />
            <Condition label="W deszczu" value={`${formatMiles(ROBOTAXI_MILES.rain)} mil`} note={`${share(ROBOTAXI_MILES.rain, total)}, dolne oszacowanie`} />
            <Condition label="W szczycie" value={`${formatMiles(ROBOTAXI_MILES.rush)} mil`} note={share(ROBOTAXI_MILES.rush, total)} />
          </ul>
          <p className="mt-5 text-sm text-muted">
            Wkrótce, bez daty startu: {ROBOTAXI_MILES.next.join(", ")}. Ostatnia lista z nazwami to{" "}
            <a
              href="https://x.com/robotaxi/status/2112988567500902438"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-fg underline decoration-accent underline-offset-4"
            >
              wpis @robotaxi z 21 października 2026
            </a>
            . San Antonio z tej listy już jeździ. Na tesla.com/robotaxi 12 grudnia jest nadal osiem miast i zdanie o
            kolejnych, bez nowych nazw. Cybercab wozi pasażerów w Miami od 10 grudnia (
            <a
              href="https://x.com/robotaxi/status/2131056484650037700"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-fg underline decoration-accent underline-offset-4"
            >
              wpis @robotaxi
            </a>
            ).
          </p>
        </div>
      </div>
      </div>
    </section>
  );
}

function share(part: number, total: number) {
  return `${new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 1 }).format((part / total) * 100)}%`;
}

function Condition({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-t border-border/70 pt-2.5">
      <span>
        {label} <span className="text-muted">{note}</span>
      </span>
      <span className="shrink-0 tabular-nums">{value}</span>
    </li>
  );
}
