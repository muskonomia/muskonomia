import { Link, createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getRobotaxiFleet, type RobotaxiCityBar, type TexasRegistry, type TexasTeslaFleet } from "@/lib/robotaxi-fleet.functions";
import { TexasFleetChart } from "@/components/texas-fleet-chart";
import { formatMiles, milesToKm } from "@/lib/fsd-counter";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/robotaxi-tracker")({
  loader: async () => {
    const fleet = await getRobotaxiFleet();
    return { fleet };
  },
  head: () =>
    pageHead({
      title: "Robotaxi Tracker",
      description:
        "Robotaxi Tesli, Waymo i Zoox w liczbach: auta bez kierowcy w miastach USA, rejestry Teksasu i Florydy, Cybercab kontra Model Y oraz mile przejechane autonomicznie.",
      path: "/robotaxi-tracker",
      image: "/img/fsd-tracker-cybercab.jpg",
      imageWidth: 1468,
      imageHeight: 1258,
    }),
  component: RobotaxiTrackerPage,
});

const linkCls = "font-semibold text-fg underline decoration-accent underline-offset-4";

function RobotaxiTrackerPage() {
  const { fleet } = Route.useLoaderData();
  const floridaTotal = FLORIDA_REGISTRY.cybercab + FLORIDA_REGISTRY.modelY;
  const texasTotal = fleet.teslaTexas?.total ?? null;
  const registryTotal = texasTotal === null ? null : texasTotal + floridaTotal;
  const registryMs = Date.parse(fleet.teslaTexas?.asOf || fleet.registry?.generatedAt || "");
  const rssTotals = fleet.texasRss?.totals ?? [];
  const rssTesla = rssTotals.find((row) => row.provider === "Tesla") ?? null;
  const rssTeslaNewer = rssTesla !== null && (!Number.isFinite(registryMs) || Date.parse(rssTesla.at) > registryMs) && rssTesla.count !== texasTotal;
  const rssNewer = rssTotals.filter((row) => !Number.isFinite(registryMs) || Date.parse(row.at) > registryMs);
  const dataStamp = warsawStamp(fleet.asOfMs) + (fleet.source === "snapshot" ? " (zapasowy zrzut)" : "");

  return (
    <div className="fsd-page relative min-h-screen bg-bg text-fg">
      <div className="relative z-10">
      <SiteHeader />
      <main id="tresc" className="mx-auto max-w-6xl px-5 pb-24 pt-28">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Tesla</p>
        <div className="mt-1.5">
          <h1 className="font-display text-[2.4rem] font-semibold tracking-tight sm:text-[3rem]">Robotaxi Tracker</h1>
          <p className="mt-3 max-w-2xl text-muted">
            Robotaxi w miastach całych Stanów, rejestry robotaxi w Teksasie i na Florydzie oraz mile przejechane autonomicznie. Liczba aktywnych FSD i licznik mil FSD są w{" "}
            <Link to="/fsd-tracker" className={linkCls}>FSD Trackerze</Link>.
          </p>
        </div>

        {/* 1. Pasek podsumowania */}
        <section aria-label="Podsumowanie" className="mt-8">
          <div className="grid gap-3 sm:grid-cols-2">
            <Tile label="Tesla w rejestrach">
              <p className="mt-2 font-display text-[2.6rem] font-semibold leading-none tabular-nums">
                {registryTotal === null ? "brak" : formatMiles(registryTotal)}
              </p>
              <p className="mt-2 text-sm text-muted">
                {texasTotal === null ? "" : "Teksas " + formatMiles(texasTotal) + " + Floryda " + formatMiles(floridaTotal)}
              </p>
              {texasTotal !== null && Number.isFinite(registryMs) ? (
                <p className="mt-1 text-xs text-muted">podział na modele, Teksas stan {registryWhen(new Date(registryMs).toISOString())}</p>
              ) : null}
              {rssTeslaNewer && rssTesla ? (
                <p className="mt-2 border-t border-border/70 pt-2 text-sm">
                  Nowsza suma: <b className="tabular-nums">{formatMiles(rssTesla.count + floridaTotal)}</b>
                  <span className="text-muted">
                    {" "}(Teksas {formatMiles(rssTesla.count)} według kanału robotaxitracker.com z {registryWhen(rssTesla.at)} + Floryda {formatMiles(floridaTotal)})
                  </span>
                </p>
              ) : null}
              <p className="mt-1 text-xs text-muted">wpisy w rejestrach stanowych</p>
            </Tile>
            <Tile label="Mile robotaxi bez nadzoru">
              <p className="mt-2 font-display text-[2.6rem] font-semibold leading-none tracking-tight tabular-nums">
                {formatMiles(milesToKm(ROBOTAXI_LIVE.miles))} <span className="text-base font-medium text-muted">km</span>
              </p>
              <p className="mt-2 text-sm tabular-nums text-muted">{formatMiles(ROBOTAXI_LIVE.miles)} mil</p>
              <p className="mt-1 text-xs text-muted">licznik Tesli, stan na {ROBOTAXI_LIVE.asOf}</p>
            </Tile>
          </div>
          <p className="mt-3 max-w-4xl text-xs text-muted">
            Dane: miasta i auta w ruchu z robotaxitracker.com, stan na {dataStamp}.
            {fleet.registry?.generatedAt ? " Rejestr Teksasu z TxDMV, stan " + registryWhen(fleet.registry.generatedAt) + "." : ""}{" "}
            Rejestr Florydy z Florida DHSMV, {FLORIDA_REGISTRY.asOf}, bez automatycznego odświeżania.
          </p>
        </section>

        {/* 2. Jedna lista miast */}
        <section className="mt-14">
          <h2 className="font-display text-3xl font-semibold tracking-tight">Miasta</h2>
          <p className="mt-2 max-w-3xl text-sm text-muted">
            Auta robotaxi widziane w ruchu, według miast. Bez znacznika jeżdżą bez kierowcy, znacznik „z kierowcą” oznacza człowieka na pokładzie.
          </p>
          {fleet.ok ? <CityList rows={fleet.cities} /> : <p className="mt-4 text-sm text-muted">Wykresy miast chwilowo niedostępne.</p>}
        </section>

        {/* 3. Tesla w Teksasie */}
        <TexasFleetChart fleet={fleet.teslaTexas} />

        {/* 4. Jedna tabela rejestrów */}
        {rssNewer.length ? (
          <section aria-label="Nowsze sumy rejestru Teksasu" className="mt-6 rounded-2xl border border-border bg-bg/75 px-5 py-4 backdrop-blur-sm">
            <h2 className="font-display text-xl font-semibold tracking-tight">Nowsze sumy rejestru Teksasu</h2>
            <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm">
              {rssNewer.map((row) => (
                <li key={row.provider}>
                  <span className="font-semibold">{row.provider}</span>{" "}
                  <b className="tabular-nums">{formatMiles(row.count)}</b>{" "}
                  <span className="text-muted">stan {registryWhen(row.at)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">
              Sumy z publicznego kanału aktualizacji robotaxitracker.com (dane TxDMV). Kanał podaje tylko łączną liczbę aut każdego operatora, bez podziału na modele, dlatego tabela i wykres niżej pokazują podział na modele ze stanu{" "}
              {Number.isFinite(registryMs) ? registryWhen(new Date(registryMs).toISOString()) : dataStamp}.
            </p>
          </section>
        ) : null}

        <OgolnyRegistry texas={fleet.teslaTexas} registry={fleet.registry} cities={fleet.cities} unsupervised={fleet} />

        {/* 5. Mile */}
        <RobotaxiMiles />

        <p className="mt-10 max-w-3xl text-sm text-muted">
          Licznik nie czyta każdego auta w tej sekundzie. Tesla bierze stan floty z jednego momentu i dokłada mile w stałym tempie. Sama pisze, że przyrost to średnie tempo floty i że liczba może nie obejmować wzrostu floty ani darmowych okresów próbnych.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a href="https://www.tesla.com/robotaxi/safety" target="_blank" rel="noopener noreferrer" className={linkCls}>Źródło mil Robotaxi: tesla.com/robotaxi/safety</a>
          <a href="https://www.tesla.com/robotaxi" target="_blank" rel="noopener noreferrer" className={linkCls}>Miasta Robotaxi: tesla.com/robotaxi</a>
          <a href="https://txmccs.txdmv.gov/truckstop/search" target="_blank" rel="noopener noreferrer" className={linkCls}>Źródło rejestru: TxDMV</a>
          <a href="https://robotaxitracker.com/" target="_blank" rel="noopener noreferrer" className={linkCls}>Źródło floty: robotaxitracker.com</a>
        </p>
        <aside className="mt-10 rounded-2xl border border-border bg-bg/75 px-6 py-5 backdrop-blur-sm">
          <p className="font-display text-xl font-semibold">Szukasz liczb o FSD?</p>
          <p className="mt-1 text-sm text-muted">
            Aktywne subskrypcje FSD i żywy licznik kilometrów przejechanych na FSD (Supervised) są na osobnej stronie.
          </p>
          <Link to="/fsd-tracker" className={"mt-3 inline-block text-sm " + linkCls}>Otwórz FSD Tracker →</Link>
        </aside>
      </main>
      <SiteFooter />
      </div>
    </div>
  );
}

function Tile({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-bg/75 px-5 py-4 backdrop-blur-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{label}</p>
      {children}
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

function registryWhen(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "brak daty";
  return warsawStamp(date.getTime());
}

function barColor(provider: string) {
  if (provider === "Waymo") return "bg-sky-400";
  return "bg-white";
}

function CityList({ rows }: { rows: RobotaxiCityBar[] }) {
  const ordered = [
    ...rows.filter((row) => row.city !== "Bez miasta"),
    ...rows.filter((row) => row.city === "Bez miasta"),
  ];
  const max = Math.max(...rows.map((row) => row.inService), 1);
  return (
    <>
      <ul aria-label="Legenda kolorów" className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted">
        <li className="flex items-center gap-2"><i aria-hidden className="inline-block h-2.5 w-4 rounded-full bg-[var(--fleet-cyber)]" /> Cybercab</li>
        <li className="flex items-center gap-2"><i aria-hidden className="inline-block h-2.5 w-4 rounded-full bg-[var(--fleet-model)]" /> Model Y</li>
        <li className="flex items-center gap-2"><i aria-hidden className="inline-block h-2.5 w-4 rounded-full bg-sky-400" /> Waymo</li>
        <li className="flex items-center gap-2"><i aria-hidden className="inline-block h-2.5 w-4 rounded-full bg-white" /> inni operatorzy</li>
      </ul>
      <ul className="mt-4 gap-x-12 lg:columns-2">
        {ordered.map((row) => {
          const tesla = row.provider === "Tesla";
          const cybercab = tesla ? Math.min(row.cybercab ?? 0, row.inService) : 0;
          const modelY = row.inService - cybercab;
          const cyberPct = row.inService ? Math.round((cybercab / row.inService) * 100) : 0;
          const split =
            tesla && row.inService
              ? cybercab > 0
                ? formatMiles(cybercab) + " Cybercab (" + cyberPct + "%) · " + formatMiles(modelY) + " Model Y (" + (100 - cyberPct) + "%)"
                : formatMiles(modelY) + " Model Y (100%)"
              : null;
          const supervised = row.mode === "supervised";
          return (
            <li key={row.mode + "-" + row.provider + "-" + row.city} className="mb-3 break-inside-avoid">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="min-w-0">
                  {row.city} <span className="text-muted">{row.provider}</span>
                  {supervised ? (
                    <span className="ml-2 rounded-full border border-[var(--fleet-model)] px-2 py-0.5 text-[11px] font-semibold text-[var(--fleet-model)]">z kierowcą</span>
                  ) : null}
                  {row.city === "Bez miasta" ? <span className="ml-2 text-xs text-muted">lokalizacja nieznana</span> : null}
                  {split ? <span className="block text-xs text-muted sm:inline sm:text-sm"> {split}</span> : null}
                </span>
                <span className="tabular-nums">{formatMiles(row.inService)}</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-white/10">
                {tesla ? (
                  <div
                    className="flex h-2 overflow-hidden rounded-full"
                    style={{ width: (row.inService / max) * 100 + "%" }}
                    role="img"
                    aria-label={row.city + " Tesla: " + formatMiles(row.inService) + " aut, " + (split ?? "")}
                  >
                    {cybercab > 0 ? <div className="h-2 bg-[var(--fleet-cyber)]" style={{ width: (cybercab / row.inService) * 100 + "%" }} /> : null}
                    {modelY > 0 ? <div className="h-2 bg-[var(--fleet-model)]" style={{ width: (modelY / row.inService) * 100 + "%" }} /> : null}
                  </div>
                ) : (
                  <div className={"h-2 rounded-full " + barColor(row.provider)} style={{ width: (row.inService / max) * 100 + "%" }} />
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

const CITY_STATE: Record<string, string> = {
  Austin: "Teksas",
  Dallas: "Teksas",
  Houston: "Teksas",
  "San Antonio": "Teksas",
  "Fort Worth": "Teksas",
  Miami: "Floryda",
  Orlando: "Floryda",
  Tampa: "Floryda",
  "Bay Area": "Kalifornia",
  "Los Angeles": "Kalifornia",
  "San Diego": "Kalifornia",
  "San Francisco": "Kalifornia",
  "Las Vegas": "Nevada",
  Phoenix: "Arizona",
  Atlanta: "Georgia",
  Nashville: "Tennessee",
  Denver: "Kolorado",
};

type OgolnyRow = {
  state: string;
  kind: "rejestr" | "potwierdzone";
  cybercab: number | null;
  modelY: number | null;
  waymo: number | null;
  zoox: number | null;
  other: number | null;
  total: number;
};

type ColKey = "cybercab" | "modelY" | "waymo" | "zoox" | "other";

function OgolnyRegistry({
  texas,
  registry,
  cities,
  unsupervised,
}: {
  texas: TexasTeslaFleet | null;
  registry: TexasRegistry | null;
  cities: RobotaxiCityBar[];
  unsupervised: { ok: boolean; teslaUnsupervised: number; teslaCybercabUnsupervised: number; teslaModelYUnsupervised: number };
}) {
  const rows: OgolnyRow[] = [];
  const txRows = registry?.rows ?? [];
  const txTesla = texas
    ? { cybercab: texas.cybercab, modelY: texas.modelY }
    : txRows.some((row) => row.provider === "Tesla")
      ? {
          cybercab: txRows.filter((row) => row.provider === "Tesla" && row.model === "Cybercab").reduce((s, r) => s + r.count, 0),
          modelY: txRows.filter((row) => row.provider === "Tesla" && row.model !== "Cybercab").reduce((s, r) => s + r.count, 0),
        }
      : null;
  const sumOf = (provider: string) => txRows.filter((row) => row.provider === provider).reduce((s, r) => s + r.count, 0);
  const modelCount = (provider: string, model: string) =>
    txRows.filter((row) => row.provider === provider && row.model === model).reduce((s, r) => s + r.count, 0);
  if (txTesla || txRows.length) {
    const known = txRows.length > 0;
    const other = txRows.filter((row) => !["Tesla", "Waymo", "Zoox"].includes(row.provider)).reduce((s, r) => s + r.count, 0);
    rows.push({
      state: "Teksas",
      kind: "rejestr",
      cybercab: txTesla ? txTesla.cybercab : null,
      modelY: txTesla ? txTesla.modelY : null,
      waymo: known ? sumOf("Waymo") : null,
      zoox: known ? sumOf("Zoox") : null,
      other: known ? other : null,
      total: known ? txRows.reduce((s, r) => s + r.count, 0) : txTesla ? txTesla.cybercab + txTesla.modelY : 0,
    });
  }
  rows.push({
    state: "Floryda",
    kind: "rejestr",
    cybercab: FLORIDA_REGISTRY.cybercab,
    modelY: FLORIDA_REGISTRY.modelY,
    waymo: null,
    zoox: null,
    other: null,
    total: FLORIDA_REGISTRY.cybercab + FLORIDA_REGISTRY.modelY,
  });

  const byState = new Map<string, { cybercab: number; modelY: number; waymo: number; zoox: number; other: number }>();
  for (const city of cities) {
    const state = CITY_STATE[city.city] ?? "Bez przypisanego stanu";
    const bucket = byState.get(state) ?? { cybercab: 0, modelY: 0, waymo: 0, zoox: 0, other: 0 };
    if (city.provider === "Tesla") {
      const cybercab = Math.min(city.cybercab ?? 0, city.inService);
      bucket.cybercab += cybercab;
      bucket.modelY += city.inService - cybercab;
    } else if (city.provider === "Waymo") bucket.waymo += city.inService;
    else if (city.provider === "Zoox") bucket.zoox += city.inService;
    else bucket.other += city.inService;
    byState.set(state, bucket);
  }
  const service = [...byState.entries()]
    .map(([state, b]) => ({
      state,
      kind: "potwierdzone" as const,
      ...b,
      total: b.cybercab + b.modelY + b.waymo + b.zoox + b.other,
    }))
    .sort((a, b) => b.total - a.total || a.state.localeCompare(b.state, "pl"));
  rows.push(...service);

  const sum = (list: OgolnyRow[], key: ColKey) => list.reduce((s, row) => s + (row[key] ?? 0), 0);
  const registerRows = rows.filter((row) => row.kind === "rejestr");
  const registerTotal = registerRows.reduce((s, row) => s + row.total, 0);
  const serviceTotal = service.reduce((s, row) => s + row.total, 0);
  const otherNames = [...new Set(txRows.filter((row) => !["Tesla", "Waymo", "Zoox"].includes(row.provider)).map((row) => row.provider))];

  const cell = (value: number | null) => (value === null ? "brak" : formatMiles(value));
  const cols: { key: ColKey; label: string; cls: string }[] = [
    { key: "cybercab", label: "Cybercab", cls: "text-[var(--fleet-cyber)]" },
    { key: "modelY", label: "Model Y", cls: "text-[var(--fleet-model)]" },
    { key: "waymo", label: "Waymo", cls: "text-sky-400" },
    { key: "zoox", label: "Zoox", cls: "text-fg" },
    { key: "other", label: otherNames.length ? "Inni (" + otherNames.join(", ") + ")" : "Inni", cls: "text-fg" },
  ];

  // Porównanie: wpisy w rejestrze kontra auta potwierdzone w ruchu.
  const confirmed = (state: string) => service.find((row) => row.state === state);
  const tx = rows.find((row) => row.kind === "rejestr" && row.state === "Teksas");
  const fl = rows.find((row) => row.kind === "rejestr" && row.state === "Floryda");
  const txC = confirmed("Teksas");
  const flC = confirmed("Floryda");
  const comparison: { label: string; reg: number; seen: number }[] = [];
  if (tx && txC) comparison.push({ label: "Tesla w Teksasie", reg: (tx.cybercab ?? 0) + (tx.modelY ?? 0), seen: txC.cybercab + txC.modelY });
  if (fl && flC) comparison.push({ label: "Tesla na Florydzie", reg: (fl.cybercab ?? 0) + (fl.modelY ?? 0), seen: flC.cybercab + flC.modelY });
  if (tx && txC && (tx.waymo ?? 0) > 0) comparison.push({ label: "Waymo w Teksasie", reg: tx.waymo ?? 0, seen: txC.waymo });
  const cmpMax = Math.max(...comparison.map((row) => row.reg), 1);

  const waymoNote =
    sumOf("Waymo") > 0
      ? "Waymo w Teksasie: " + formatMiles(modelCount("Waymo", "Jaguar I-Pace")) + " Jaguar I-Pace i " + formatMiles(modelCount("Waymo", "Zeekr RT")) + " Zeekr RT."
      : "";

  return (
    <section className="mt-14 overflow-hidden rounded-2xl border border-border bg-bg/75 backdrop-blur-sm">
      <div className="px-5 pt-5 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight">Rejestry i auta w ruchu</h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">
          Wiersze „rejestr” to wpisy w rejestrach stanowych: pozwolenie na przewozy, a nie liczba aut na ulicy. Wiersze „potwierdzone” to auta widziane w ruchu, zsumowane z miast robotaxitracker.com. To dwa różne rodzaje liczb, więc nie sumujemy ich razem. „Brak” oznacza, że dane tego nie podają, a na Florydzie rejestr obejmuje tylko Teslę.
        </p>
        <ul aria-label="Legenda kolorów" className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted">
          <li className="flex items-center gap-2"><i aria-hidden className="inline-block h-2.5 w-4 rounded-full bg-[var(--fleet-cyber)]" /> Cybercab</li>
          <li className="flex items-center gap-2"><i aria-hidden className="inline-block h-2.5 w-4 rounded-full bg-[var(--fleet-model)]" /> Model Y</li>
          <li className="flex items-center gap-2"><i aria-hidden className="inline-block h-2.5 w-4 rounded-full bg-sky-400" /> Waymo</li>
          <li className="flex items-center gap-2"><i aria-hidden className="inline-block h-2.5 w-4 rounded-full bg-white" /> Zoox i inni</li>
        </ul>
      </div>

      <div className="mx-5 mt-5 rounded-xl border border-border/70 px-4 py-4 sm:mx-6 sm:px-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Tesla bez kierowcy</p>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-5 gap-y-1">
          <p className="font-display text-[2.6rem] font-semibold leading-none tabular-nums">
            {unsupervised.ok ? formatMiles(unsupervised.teslaUnsupervised) : "brak"}
          </p>
          <p className="text-sm text-muted">
            {unsupervised.ok
              ? formatMiles(unsupervised.teslaCybercabUnsupervised) + " Cybercab · " + formatMiles(unsupervised.teslaModelYUnsupervised) + " Model Y"
              : "dane chwilowo niedostępne"}
          </p>
        </div>
        <p className="mt-2 text-xs text-muted">auta widziane w ruchu</p>
      </div>

      {comparison.length ? (
        <div className="mx-5 mt-5 rounded-xl border border-border/70 px-4 py-4 sm:mx-6">
          <h3 className="font-display text-xl font-semibold tracking-tight">Rejestr kontra ulica</h3>
          <ul className="mt-3 space-y-3">
            {comparison.map((row) => (
              <li key={row.label}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span>{row.label}</span>
                  <span className="tabular-nums">
                    <b>{formatMiles(row.seen)}</b> w ruchu z <b>{formatMiles(row.reg)}</b> w rejestrze
                    <span className="ml-2 text-muted">{Math.round((row.seen / row.reg) * 100)}%</span>
                  </span>
                </div>
                <div className="relative mt-1.5 h-2 rounded-full bg-white/10" style={{ width: (row.reg / cmpMax) * 100 + "%" }}>
                  <div className="h-2 rounded-full bg-[var(--fleet-cyber)]" style={{ width: (row.seen / row.reg) * 100 + "%" }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-4 hidden overflow-x-auto md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              <th className="px-6 py-2 font-semibold">Stan</th>
              <th className="px-3 py-2 font-semibold">Dane</th>
              {cols.map((col) => (
                <th key={col.key} className={"px-3 py-2 text-right font-semibold " + col.cls}>{col.label}</th>
              ))}
              <th className="px-6 py-2 text-right font-semibold">Razem</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.kind + "-" + row.state} className="border-t border-border/70">
                <td className="px-6 py-2.5">{row.state}</td>
                <td className="px-3 py-2.5 text-muted">{row.kind}</td>
                {cols.map((col) => (
                  <td key={col.key} className="px-3 py-2.5 text-right tabular-nums">{cell(row[col.key])}</td>
                ))}
                <td className="px-6 py-2.5 text-right font-semibold tabular-nums">{formatMiles(row.total)}</td>
              </tr>
            ))}
            <tr className="border-t border-border font-semibold">
              <td className="px-6 py-3">Razem rejestry</td>
              <td className="px-3 py-3 font-normal text-muted">rejestr</td>
              {cols.map((col) => (
                <td key={col.key} className="px-3 py-3 text-right tabular-nums">{formatMiles(sum(registerRows, col.key))}</td>
              ))}
              <td className="px-6 py-3 text-right tabular-nums">{formatMiles(registerTotal)}</td>
            </tr>
            {service.length ? (
              <tr className="border-t border-border/70 font-semibold">
                <td className="px-6 py-3">Razem potwierdzone</td>
                <td className="px-3 py-3 font-normal text-muted">potwierdzone</td>
                {cols.map((col) => (
                  <td key={col.key} className="px-3 py-3 text-right tabular-nums">{formatMiles(sum(service, col.key))}</td>
                ))}
                <td className="px-6 py-3 text-right tabular-nums">{formatMiles(serviceTotal)}</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <ul className="mt-4 space-y-2 px-5 md:hidden">
        {[
          ...rows.map((row) => ({ key: row.kind + "-" + row.state, title: row.state, kind: row.kind as string, total: row.total, get: (k: ColKey) => row[k], strong: false })),
          { key: "sum-reg", title: "Razem rejestry", kind: "rejestr", total: registerTotal, get: (k: ColKey) => sum(registerRows, k), strong: true },
          ...(service.length ? [{ key: "sum-svc", title: "Razem potwierdzone", kind: "potwierdzone", total: serviceTotal, get: (k: ColKey) => sum(service, k), strong: true }] : []),
        ].map((item) => (
          <li key={item.key} className={"rounded-xl border px-3.5 py-2.5 " + (item.strong ? "border-border" : "border-border/70")}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">
                {item.title} <span className="font-normal text-muted">· {item.kind}</span>
              </span>
              <span className="font-semibold tabular-nums">{formatMiles(item.total)}</span>
            </div>
            <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs">
              {cols
                .filter((col) => item.get(col.key) !== null && item.get(col.key) !== 0)
                .map((col) => (
                  <span key={col.key} className="tabular-nums">
                    <span className={col.cls}>{col.label}</span> {cell(item.get(col.key))}
                  </span>
                ))}
            </p>
          </li>
        ))}
      </ul>

      <p className="px-5 pt-4 text-sm text-muted sm:px-6">
        {waymoNote} Miami: na imprezie startowej 10 grudnia Eric Earley z Tesli powiedział, że w aktywnej flocie jest około 200 Cybercabów, a 11 grudnia miało dojść około 100 kolejnych, razem około 300 (relacja{" "}
        <a href="https://x.com/SawyerMerritt/status/2131172877269348369" target="_blank" rel="noopener noreferrer" className={linkCls}>Sawyera Merritta</a>
        ). Tesla nie opublikowała własnej liczby floty w Miami, a setka kolejnych aut nie jest potwierdzona. Dane Florydy podał{" "}
        <a href="https://x.com/SawyerMerritt/status/2131072935544623383" target="_blank" rel="noopener noreferrer" className={linkCls}>Sawyer Merritt na X</a>.
      </p>
      <div className="pb-4" />
    </section>
  );
}

const ROBOTAXI_LIVE = {
  miles: 15_874_556,
  asOf: "19 grudnia 2026",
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
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">Mile po miastach</h2>
      <p className="mt-2 max-w-3xl text-sm text-muted">
        Raport Tesli od {ROBOTAXI_MILES.from} do {ROBOTAXI_MILES.asOf}, nowszego nie ma. To odczyt z tabeli miast, a nie żywy licznik z kafelka na górze strony ({formatMiles(ROBOTAXI_LIVE.miles)} mil).
      </p>
      <p className="mt-5 font-display text-4xl font-semibold leading-none tracking-tight tabular-nums sm:text-5xl">
        {formatMiles(milesToKm(total))} <span className="text-xl font-medium text-muted">km</span>
      </p>
      <p className="mt-2 text-sm text-muted">{formatMiles(total)} mil</p>

      <div className="mt-5 flex h-4 overflow-hidden rounded-full" aria-hidden>
        {ROBOTAXI_MILES.cities.map((row, i) => (
          <div key={row.city} style={{ width: (row.miles / total) * 100 + "%", background: CITY_BANDS[i] }} />
        ))}
      </div>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Pasma to miasta ułożone narastająco od Q1 do Q4. Tesla nie podała liczb na koniec kwartałów, więc krzywej nie odrysowujemy. Austin to {share(ROBOTAXI_MILES.cities[0].miles, total)} całości, Teksas {share(texas, total)}.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight">Lokalizacje</h3>
          <ul className="mt-4">
            {ROBOTAXI_MILES.cities.map((row) => (
              <li key={row.city} className="flex items-baseline justify-between gap-4 border-t border-border/70 py-2.5 text-sm">
                <span>{row.city} <span className="text-muted">{row.region}</span></span>
                <span className="tabular-nums">
                  {formatMiles(milesToKm(row.miles))} km
                  <span className="ml-2 text-muted">{formatMiles(row.miles)} mil · {share(row.miles, total)}</span>
                </span>
              </li>
            ))}
            {ROBOTAXI_MILES.openWithoutMiles.map((row) => (
              <li key={row.city} className="flex items-baseline justify-between gap-4 border-t border-border/70 py-2.5 text-sm">
                <span>{row.city} <span className="text-muted">{row.region}</span></span>
                <span className="text-muted">bez osobnego przebiegu</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            Fort Worth jeździ od 3 listopada (
            <a href="https://x.com/robotaxi/status/2117128711761985656" target="_blank" rel="noopener noreferrer" className={linkCls}>wpis @robotaxi</a>
            ), San Antonio od 9 listopada (
            <a href="https://x.com/robotaxi/status/2119678179963187564" target="_blank" rel="noopener noreferrer" className={linkCls}>wpis @robotaxi</a>
            ). Od 12 listopada usługa działa całą dobę w każdym mieście (
            <a href="https://x.com/robotaxi/status/2120736143566344324" target="_blank" rel="noopener noreferrer" className={linkCls}>wpis @robotaxi</a>
            ).
          </p>
        </div>
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight">W tych samych milach</h3>
          <p className="mt-3 text-sm">
            Tesla liczy <b>0</b> rannych, <b>0</b> odpalonych poduszek i <b>0</b> potrąceń pieszych i rowerzystów z winy Robotaxi.
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <Condition label="Po zmroku" value={formatMiles(ROBOTAXI_MILES.dark) + " mil"} note={share(ROBOTAXI_MILES.dark, total)} />
            <Condition label="W deszczu" value={formatMiles(ROBOTAXI_MILES.rain) + " mil"} note={share(ROBOTAXI_MILES.rain, total) + ", dolne oszacowanie"} />
            <Condition label="W szczycie" value={formatMiles(ROBOTAXI_MILES.rush) + " mil"} note={share(ROBOTAXI_MILES.rush, total)} />
          </ul>
          <p className="mt-5 text-sm text-muted">
            Wkrótce, bez daty startu: {ROBOTAXI_MILES.next.join(", ")} (ostatnia lista z nazwami to{" "}
            <a href="https://x.com/robotaxi/status/2112988567500902438" target="_blank" rel="noopener noreferrer" className={linkCls}>wpis @robotaxi z 21 października 2026</a>
            ). Cybercab wozi pasażerów w Miami od 10 grudnia (
            <a href="https://x.com/robotaxi/status/2131056484650037700" target="_blank" rel="noopener noreferrer" className={linkCls}>wpis @robotaxi</a>
            ).
          </p>
        </div>
      </div>
    </section>
  );
}

function share(part: number, total: number) {
  return new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 1 }).format((part / total) * 100) + "%";
}

function Condition({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-t border-border/70 pt-2.5">
      <span>{label} <span className="text-muted">{note}</span></span>
      <span className="shrink-0 tabular-nums">{value}</span>
    </li>
  );
}
