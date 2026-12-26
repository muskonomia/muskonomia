import type { RobotaxiFleet } from "@/lib/robotaxi-fleet.functions";

// Zapasowy zrzut danych robotaxitracker.com z 19 grudnia 2026, 09:31 czasu polskiego.
// Używany, gdy żywy odczyt z robotaxitracker.com się nie powiedzie.
export const ROBOTAXI_FLEET_SNAPSHOT: RobotaxiFleet = {
  "ok": true,
  "source": "snapshot",
  "asOfMs": 1797669086000,
  "teslaUnsupervised": 1875,
  "teslaModelYUnsupervised": 811,
  "teslaCybercabUnsupervised": 1064,
  "cities": [
    {
      "city": "Bay Area",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 1917
    },
    {
      "city": "Austin",
      "provider": "Tesla",
      "mode": "unsupervised",
      "inService": 887,
      "cybercab": 633
    },
    {
      "city": "Bay Area",
      "provider": "Tesla",
      "mode": "supervised",
      "inService": 839
    },
    {
      "city": "Los Angeles",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 573
    },
    {
      "city": "Phoenix",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 415
    },
    {
      "city": "Dallas",
      "provider": "Tesla",
      "mode": "unsupervised",
      "inService": 375,
      "cybercab": 206
    },
    {
      "city": "Austin",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 289
    },
    {
      "city": "Miami",
      "provider": "Tesla",
      "mode": "unsupervised",
      "inService": 264,
      "cybercab": 222
    },
    {
      "city": "Houston",
      "provider": "Tesla",
      "mode": "unsupervised",
      "inService": 163
    },
    {
      "city": "Miami",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 123
    },
    {
      "city": "Bay Area",
      "provider": "Zoox",
      "mode": "unsupervised",
      "inService": 92
    },
    {
      "city": "Orlando",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 86
    },
    {
      "city": "Dallas",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 73
    },
    {
      "city": "San Antonio",
      "provider": "Tesla",
      "mode": "unsupervised",
      "inService": 66
    },
    {
      "city": "Las Vegas",
      "provider": "Zoox",
      "mode": "unsupervised",
      "inService": 64
    },
    {
      "city": "Fort Worth",
      "provider": "Tesla",
      "mode": "unsupervised",
      "inService": 63
    },
    {
      "city": "San Diego",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 59
    },
    {
      "city": "Houston",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 48
    },
    {
      "city": "Nashville",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 40
    },
    {
      "city": "Tampa",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 33
    },
    {
      "city": "Atlanta",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 32
    },
    {
      "city": "Las Vegas",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 32
    },
    {
      "city": "Tampa",
      "provider": "Tesla",
      "mode": "unsupervised",
      "inService": 29
    },
    {
      "city": "San Antonio",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 24
    },
    {
      "city": "Denver",
      "provider": "Waymo",
      "mode": "unsupervised",
      "inService": 22
    },
    {
      "city": "Bez miasta",
      "provider": "Tesla",
      "mode": "unsupervised",
      "inService": 17,
      "cybercab": 3
    },
    {
      "city": "Orlando",
      "provider": "Tesla",
      "mode": "unsupervised",
      "inService": 11
    }
  ],
  "registry": {
    "generatedAt": "2026-12-19T08:17:45.212Z",
    "rows": [
      {
        "provider": "Tesla",
        "model": "Cybercab",
        "count": 1712
      },
      {
        "provider": "Tesla",
        "model": "Model Y",
        "count": 734
      },
      {
        "provider": "Waymo",
        "model": "Jaguar I-Pace",
        "count": 934
      },
      {
        "provider": "Waymo",
        "model": "Zeekr RT",
        "count": 674
      },
      {
        "provider": "Zoox",
        "model": "Zoox",
        "count": 127
      },
      {
        "provider": "Avride",
        "model": "Hyundai Ioniq 5",
        "count": 344
      }
    ]
  },
  "teslaTexas": {
    "asOf": "2026-12-19T08:17:45.212Z",
    "cybercab": 1712,
    "modelY": 734,
    "total": 2446,
    "latestBatch": 151,
    "latestBatchDate": "2026-12-18",
    "last7": 151,
    "leadDate": "2026-10-27",
    "points": [
      {
        "date": "2026-06-10",
        "cybercab": 0,
        "modelY": 69
      },
      {
        "date": "2026-06-28",
        "cybercab": 0,
        "modelY": 84
      },
      {
        "date": "2026-07-02",
        "cybercab": 0,
        "modelY": 102
      },
      {
        "date": "2026-07-15",
        "cybercab": 0,
        "modelY": 117
      },
      {
        "date": "2026-07-16",
        "cybercab": 0,
        "modelY": 174
      },
      {
        "date": "2026-07-30",
        "cybercab": 0,
        "modelY": 180
      },
      {
        "date": "2026-08-19",
        "cybercab": 0,
        "modelY": 185
      },
      {
        "date": "2026-08-22",
        "cybercab": 0,
        "modelY": 190
      },
      {
        "date": "2026-08-27",
        "cybercab": 0,
        "modelY": 269
      },
      {
        "date": "2026-08-31",
        "cybercab": 45,
        "modelY": 269
      },
      {
        "date": "2026-09-02",
        "cybercab": 45,
        "modelY": 375
      },
      {
        "date": "2026-09-04",
        "cybercab": 45,
        "modelY": 387
      },
      {
        "date": "2026-09-08",
        "cybercab": 49,
        "modelY": 388
      },
      {
        "date": "2026-09-10",
        "cybercab": 49,
        "modelY": 390
      },
      {
        "date": "2026-09-18",
        "cybercab": 58,
        "modelY": 390
      },
      {
        "date": "2026-09-21",
        "cybercab": 67,
        "modelY": 409
      },
      {
        "date": "2026-09-22",
        "cybercab": 69,
        "modelY": 410
      },
      {
        "date": "2026-09-23",
        "cybercab": 69,
        "modelY": 420
      },
      {
        "date": "2026-09-25",
        "cybercab": 126,
        "modelY": 420
      },
      {
        "date": "2026-10-01",
        "cybercab": 158,
        "modelY": 420
      },
      {
        "date": "2026-10-02",
        "cybercab": 169,
        "modelY": 420
      },
      {
        "date": "2026-10-08",
        "cybercab": 319,
        "modelY": 420
      },
      {
        "date": "2026-10-14",
        "cybercab": 349,
        "modelY": 420
      },
      {
        "date": "2026-10-16",
        "cybercab": 349,
        "modelY": 454
      },
      {
        "date": "2026-10-21",
        "cybercab": 351,
        "modelY": 507
      },
      {
        "date": "2026-10-23",
        "cybercab": 420,
        "modelY": 507
      },
      {
        "date": "2026-10-24",
        "cybercab": 463,
        "modelY": 507
      },
      {
        "date": "2026-10-27",
        "cybercab": 573,
        "modelY": 507
      },
      {
        "date": "2026-10-30",
        "cybercab": 573,
        "modelY": 631
      },
      {
        "date": "2026-11-01",
        "cybercab": 573,
        "modelY": 671
      },
      {
        "date": "2026-11-08",
        "cybercab": 573,
        "modelY": 709
      },
      {
        "date": "2026-11-10",
        "cybercab": 573,
        "modelY": 729
      },
      {
        "date": "2026-11-11",
        "cybercab": 573,
        "modelY": 730
      },
      {
        "date": "2026-11-14",
        "cybercab": 573,
        "modelY": 733
      },
      {
        "date": "2026-11-17",
        "cybercab": 773,
        "modelY": 734
      },
      {
        "date": "2026-11-24",
        "cybercab": 822,
        "modelY": 734
      },
      {
        "date": "2026-11-26",
        "cybercab": 1107,
        "modelY": 734
      },
      {
        "date": "2026-12-02",
        "cybercab": 1224,
        "modelY": 734
      },
      {
        "date": "2026-12-11",
        "cybercab": 1561,
        "modelY": 734
      },
      {
        "date": "2026-12-18",
        "cybercab": 1712,
        "modelY": 734
      }
    ]
  },
  "texasRss": null
};
