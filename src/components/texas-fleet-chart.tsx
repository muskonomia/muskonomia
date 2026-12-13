import { useEffect, useRef, useState } from "react";
import { formatMiles } from "@/lib/fsd-counter";
import type { TexasTeslaFleet, TexasTeslaPoint } from "@/lib/robotaxi-fleet.functions";

function utcDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function plDay(iso: string) {
  return new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", timeZone: "UTC" }).format(utcDate(iso));
}

function shortDay(iso: string) {
  return new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "short", timeZone: "UTC" }).format(utcDate(iso));
}

const SSR_WIDTH = 880;

function StepChart({ points }: { points: TexasTeslaPoint[] }) {
  const holder = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(SSR_WIDTH);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const measure = () => setWidth(Math.max(280, Math.round(el.getBoundingClientRect().width)));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const narrow = width < 520;
  const w = width;
  const h = narrow ? Math.round(w * 0.8) : Math.round(Math.min(320, Math.max(230, w * 0.34)));
  const pad = narrow ? { l: 40, r: 74, t: 12, b: 26 } : { l: 46, r: 100, t: 18, b: 32 };
  const axisSize = narrow ? 11 : 12;
  const nameSize = narrow ? 11 : 13;
  const numSize = narrow ? 16 : 20;

  const n = points.length;
  const maxVal = Math.max(...points.map((point) => Math.max(point.cybercab, point.modelY)), 1);
  const yMax = Math.max(100, Math.ceil(maxVal / 100) * 100);
  const t0 = utcDate(points[0].date).getTime();
  const t1 = utcDate(points[n - 1].date).getTime();
  const span = Math.max(t1 - t0, 1);
  const xAt = (iso: string) => pad.l + ((utcDate(iso).getTime() - t0) / span) * (w - pad.l - pad.r);
  const yAt = (value: number) => pad.t + (1 - value / yMax) * (h - pad.t - pad.b);
  const f = (value: number) => (Math.round(value * 10) / 10).toFixed(1);

  const step = (key: "cybercab" | "modelY") => {
    let d = "M " + f(xAt(points[0].date)) + " " + f(yAt(points[0][key]));
    for (let i = 1; i < n; i += 1) d += " H " + f(xAt(points[i].date)) + " V " + f(yAt(points[i][key]));
    return d;
  };

  const last = points[n - 1];
  const baseY = f(yAt(0));
  const area = step("cybercab") + " L " + f(xAt(last.date)) + " " + baseY + " L " + f(xAt(points[0].date)) + " " + baseY + " Z";
  const ticks = [0, yMax / 2, yMax];

  const yCyber = yAt(last.cybercab);
  const yModel = yAt(last.modelY);
  const gap = narrow ? 16 : 20;
  let cyberNameY = Math.max(pad.t + nameSize, yCyber - 6);
  let cyberNumY = cyberNameY + gap;
  let modelNameY = Math.max(pad.t + nameSize, yModel - 6);
  let modelNumY = modelNameY + gap;
  if (Math.abs(cyberNumY - modelNameY) < (narrow ? 22 : 28) && cyberNumY < modelNameY) {
    modelNameY = cyberNumY + (narrow ? 20 : 26);
    modelNumY = modelNameY + gap;
  }
  if (Math.abs(modelNumY - cyberNameY) < (narrow ? 22 : 28) && modelNumY < cyberNameY) {
    cyberNameY = modelNumY + (narrow ? 20 : 26);
    cyberNumY = cyberNameY + gap;
  }
  const endX = xAt(last.date);
  const labelX = endX + (narrow ? 8 : 10);
  const r = narrow ? 4 : 5;
  const d = narrow ? 3.5 : 4.5;

  return (
    <div ref={holder} className="w-full">
      <svg
        viewBox={"0 0 " + w + " " + h}
        width={w}
        height={h}
        className="block h-auto w-full"
        role="img"
        aria-label={
          "Rejestr Tesli w Teksasie. Cybercab " + formatMiles(last.cybercab) + ", Model Y " + formatMiles(last.modelY) +
          ". Oś od " + shortDay(points[0].date) + " do " + shortDay(last.date) + "."
        }
      >
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={pad.l} x2={w - pad.r} y1={yAt(tick)} y2={yAt(tick)} stroke="var(--fleet-rule)" strokeWidth={1} />
            <text x={pad.l - 8} y={yAt(tick) + 4} textAnchor="end" fill="var(--color-muted)" fontSize={axisSize}>
              {formatMiles(tick)}
            </text>
          </g>
        ))}
        <path d={area} fill="var(--fleet-cyber)" opacity={0.13} />
        <path
          d={step("modelY")}
          fill="none"
          stroke="var(--fleet-model)"
          strokeWidth={narrow ? 1.6 : 1.75}
          strokeDasharray="7 4.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d={step("cybercab")}
          fill="none"
          stroke="var(--fleet-cyber)"
          strokeWidth={narrow ? 2.75 : 3.25}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx={endX} cy={yCyber} r={r} fill="var(--fleet-cyber)" stroke="var(--color-surface)" strokeWidth={1.5} />
        <g transform={"translate(" + endX + " " + yModel + ") rotate(45)"}>
          <rect x={-d} y={-d} width={d * 2} height={d * 2} fill="var(--color-surface)" stroke="var(--fleet-model)" strokeWidth={1.75} />
        </g>
        <text x={labelX} y={cyberNameY} fill="var(--fleet-cyber)" fontSize={nameSize}>
          Cybercab
        </text>
        <text x={labelX} y={cyberNumY} fill="var(--fleet-cyber)" fontSize={numSize} fontWeight={600} className="font-display">
          {formatMiles(last.cybercab)}
        </text>
        <text x={labelX} y={modelNameY} fill="var(--fleet-model)" fontSize={nameSize}>
          Model Y
        </text>
        <text x={labelX} y={modelNumY} fill="var(--fleet-model)" fontSize={numSize} fontWeight={600} className="font-display">
          {formatMiles(last.modelY)}
        </text>
        <text x={pad.l} y={h - 8} fill="var(--color-muted)" fontSize={axisSize}>
          {shortDay(points[0].date)}
        </text>
        <text x={w - pad.r} y={h - 8} textAnchor="end" fill="var(--color-muted)" fontSize={axisSize}>
          {shortDay(last.date)}
        </text>
      </svg>
    </div>
  );
}

export function TexasFleetChart({ fleet }: { fleet: TexasTeslaFleet | null }) {
  if (!fleet?.points.length) {
    return <p className="mt-8 text-sm text-muted">Wykres rejestru Teksasu chwilowo niedostępny.</p>;
  }
  const ahead = fleet.cybercab > fleet.modelY;
  const tied = fleet.cybercab === fleet.modelY;
  const share = fleet.total ? Math.round((fleet.cybercab / fleet.total) * 100) : 0;
  const modelShare = fleet.total ? 100 - share : 0;
  const headline = ahead
    ? "Cybercab wyprzedził Model Y"
    : tied
      ? "Cybercab zrównał się z Model Y"
      : "Cybercab jest jeszcze za Modelem Y";
  const sub =
    ahead && fleet.leadDate
      ? "Przewaga od " + plDay(fleet.leadDate) + " · " + formatMiles(fleet.total) + " aut w rejestrze"
      : formatMiles(fleet.total) + " aut w rejestrze";

  return (
    <section
      aria-labelledby="fleet-headline"
      className="mt-8 overflow-hidden rounded-[20px] border border-[var(--fleet-rule)] bg-surface px-3.5 pb-3.5 pt-4 text-fg sm:px-8 sm:pb-5 sm:pt-7"
    >
      <p className="text-sm font-semibold text-[var(--fleet-cyber)]">Tesla Robotaxi · Teksas</p>

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] items-center gap-2">
        <div className="min-w-0 px-2 pt-1 text-center">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[var(--fleet-cyber)] sm:text-[15px]">Cybercab</p>
          <p className="mt-0.5 font-display text-[clamp(3.4rem,17vw,6.5rem)] font-semibold leading-[0.84] tabular-nums text-[var(--fleet-cyber)]">
            {formatMiles(fleet.cybercab)}
          </p>
        </div>
        <div aria-hidden className="h-14 bg-[var(--fleet-rule)] sm:h-[84px]" />
        <div className="min-w-0 px-2 pt-1 text-center">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[var(--fleet-model)] sm:text-[15px]">Model Y</p>
          <p className="mt-0.5 font-display text-[clamp(3.4rem,17vw,6.5rem)] font-semibold leading-[0.84] tabular-nums text-[var(--fleet-model)]">
            {formatMiles(fleet.modelY)}
          </p>
        </div>
      </div>

      <div
        aria-hidden
        className="mt-3.5 flex h-[34px] overflow-hidden rounded-full font-display text-lg font-semibold text-[#0B1B2B] sm:mt-[18px] sm:h-10 sm:text-[22px]"
      >
        <span className="flex min-w-0 items-center justify-center bg-[var(--fleet-cyber)]" style={{ width: share + "%" }}>
          {share > 0 ? share + "%" : ""}
        </span>
        <span className="flex min-w-0 items-center justify-center bg-[var(--fleet-model)]" style={{ width: modelShare + "%" }}>
          {modelShare > 0 ? modelShare + "%" : ""}
        </span>
      </div>

      <h2 id="fleet-headline" className="mt-5 font-display text-[28px] font-semibold leading-none tracking-[0.01em] sm:text-[34px]">
        {headline}
      </h2>
      <p className="mt-2 text-[15px] text-muted sm:text-base">{sub}</p>
      <p className="mt-1.5 text-[15px] sm:text-base">Cybercab to {share}% floty Tesli w Teksasie</p>

      <div className="mt-[18px]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <p className="text-[13px] font-semibold">Rejestr Tesli w Teksasie</p>
          <ul className="m-0 flex list-none flex-wrap gap-x-[18px] gap-y-1 p-0 text-[13px]">
            <li className="flex items-center gap-2">
              <i aria-hidden className="inline-block w-[26px] border-t-4 border-[var(--fleet-cyber)]" /> Cybercab
            </li>
            <li className="flex items-center gap-2">
              <i aria-hidden className="inline-block w-[26px] border-t-2 border-dashed border-[var(--fleet-model)]" /> Model Y
            </li>
          </ul>
        </div>
        <StepChart points={fleet.points} />
      </div>

      <div className="mt-1.5 grid grid-cols-1 border-[var(--fleet-rule)] sm:grid-cols-3 sm:border-t">
        <p className="flex items-baseline justify-between gap-3 border-t border-[var(--fleet-rule)] py-2.5 sm:block sm:border-t-0 sm:py-3 sm:pb-1 sm:pr-3.5">
          <b className="block font-display text-[28px] font-semibold leading-none tabular-nums sm:text-[32px]">
            +{formatMiles(fleet.latestBatch)}
          </b>
          <span className="block text-right text-[13px] text-muted sm:mt-1 sm:text-left">
            ostatnia partia · {shortDay(fleet.latestBatchDate)}
          </span>
        </p>
        <p className="flex items-baseline justify-between gap-3 border-t border-[var(--fleet-rule)] py-2.5 sm:block sm:border-l sm:border-t-0 sm:py-3 sm:pb-1 sm:pl-4 sm:pr-3.5">
          <b className="block font-display text-[28px] font-semibold leading-none tabular-nums sm:text-[32px]">
            +{formatMiles(fleet.last7)}
          </b>
          <span className="block text-right text-[13px] text-muted sm:mt-1 sm:text-left">Cybercab przez 7 dni</span>
        </p>
        <p className="flex items-baseline justify-between gap-3 border-t border-[var(--fleet-rule)] py-2.5 sm:block sm:border-l sm:border-t-0 sm:py-3 sm:pb-1 sm:pl-4">
          <b className="block font-display text-[28px] font-semibold leading-none tabular-nums sm:text-[32px]">
            {formatMiles(fleet.modelY)}
          </b>
          <span className="block text-right text-[13px] text-muted sm:mt-1 sm:text-left">Model Y</span>
        </p>
      </div>

      <p className="mt-3.5 text-[12.5px] leading-[1.45] text-muted">
        Źródło: publiczny rejestr TxDMV, odczyt robotaxitracker.com
        {fleet.asOf ? " · stan " + registryStamp(fleet.asOf) : ""}. Wpis w rejestrze, nie liczba aut na ulicy.
      </p>
    </section>
  );
}

function registryStamp(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return (
    new Intl.DateTimeFormat("pl-PL", {
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Warsaw",
    }).format(date) + " czasu polskiego"
  );
}
