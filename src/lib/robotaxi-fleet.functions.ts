import { createServerFn } from "@tanstack/react-start";

export type RobotaxiCityBar = {
  city: string;
  provider: string;
  mode: "unsupervised" | "supervised";
  inService: number;
  cybercab?: number;
};

export type TexasRegistryRow = {
  provider: string;
  model: string;
  count: number;
};

export type TexasRegistry = {
  generatedAt: string;
  rows: TexasRegistryRow[];
};

export type TexasTeslaPoint = {
  date: string;
  cybercab: number;
  modelY: number;
};

export type TexasTeslaFleet = {
  asOf: string;
  cybercab: number;
  modelY: number;
  total: number;
  latestBatch: number;
  latestBatchDate: string;
  last7: number;
  leadDate: string | null;
  points: TexasTeslaPoint[];
};

export type TexasRssTotal = {
  provider: string;
  count: number;
  /** ISO timestamp of the RSS entry that reported this total. */
  at: string;
};

export type TexasRssTotals = {
  totals: TexasRssTotal[];
};

export type RobotaxiFleet = {
  ok: boolean;
  /** Where the fleet data comes from: a live read or the saved fallback snapshot. */
  source: "live" | "snapshot";
  /** Time the data describes (live read time or snapshot time), not the page request time. */
  asOfMs: number;
  teslaUnsupervised: number;
  teslaModelYUnsupervised: number;
  teslaCybercabUnsupervised: number;
  cities: RobotaxiCityBar[];
  registry: TexasRegistry | null;
  teslaTexas: TexasTeslaFleet | null;
  /** Newer Texas registry totals per provider from the public robotaxitracker.com updates feed. */
  texasRss: TexasRssTotals | null;
};

const HOUR = 60 * 60 * 1000;
const RSS_TTL = 30 * 60 * 1000;
const RETRY_AFTER_FAIL = 10 * 60 * 1000;

let cache: { at: number; value: RobotaxiFleet } | null = null;
let lastLiveAttempt = 0;
let rssCache: { at: number; value: TexasRssTotals | null } | null = null;

async function loadRss(): Promise<TexasRssTotals | null> {
  const now = Date.now();
  if (rssCache && now - rssCache.at < (rssCache.value ? RSS_TTL : RETRY_AFTER_FAIL)) return rssCache.value;
  try {
    const { loadTexasRssTotals } = await import("@/lib/robotaxi-fleet.server");
    const value = await loadTexasRssTotals();
    if (value) {
      rssCache = { at: now, value };
      return value;
    }
  } catch {
    // keep the previous RSS result below
  }
  rssCache = { at: now, value: rssCache?.value ?? null };
  return rssCache.value;
}

async function loadFleet(): Promise<RobotaxiFleet> {
  const now = Date.now();
  if (cache && now - cache.at < HOUR) return cache.value;
  if (now - lastLiveAttempt >= RETRY_AFTER_FAIL || !lastLiveAttempt) {
    lastLiveAttempt = now;
    try {
      const { loadRobotaxiFleet } = await import("@/lib/robotaxi-fleet.server");
      const value = await loadRobotaxiFleet(now);
      if (value.ok && value.cities.length > 0) {
        cache = { at: now, value: { ...value, source: "live", asOfMs: now, texasRss: null } };
        return cache.value;
      }
    } catch {
      // fall through to the last good live result or the snapshot
    }
  }
  // Never replace a good live result with an empty one.
  if (cache?.value.ok) return cache.value;
  const { ROBOTAXI_FLEET_SNAPSHOT } = await import("@/lib/robotaxi-fleet.snapshot");
  return ROBOTAXI_FLEET_SNAPSHOT;
}

export const getRobotaxiFleet = createServerFn({ method: "GET" }).handler(async (): Promise<RobotaxiFleet> => {
  const [fleet, texasRss] = await Promise.all([loadFleet(), loadRss()]);
  return { ...fleet, texasRss };
});
