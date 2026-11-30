import type { Post } from "./posts";

export const postsGgpu: Post[] = [
  {
    slug: "google-chce-wynajac-od-spacex-wiecej-mocy-obliczeniowej",
    kicker: "SpaceX",
    topic: "spacex",
    title: "Google chce wynająć od SpaceX więcej mocy obliczeniowej",
    excerpt:
      "Średnia cena wynajmu GPU w SpaceX rośnie, bo drożeją duże bloki do treningu, a tanieją pule poniżej około 5 tysięcy układów. Elon Musk potwierdził też, że Google chce wynająć więcej mocy obliczeniowej.",
    date: "29 listopada 2026",
    isoDate: "2026-11-29",
    img: "/img/spacex-gpu-google-colossus.jpg",
    credit: "Hala serwerowa kampusu Colossus w Memphis. Źródło: SpaceX, strona Mid-South.",
    xPostId: "2127109207392415838",
    body: [
      {
        type: "p",
        text: "Średnia cena wynajmu jednego GPU w SpaceX rośnie, choć pule poniżej około 5 tysięcy układów tanieją. [Elon Musk](https://x.com/elonmusk/status/2126572259896623544) napisał 28 listopada 2026 r., że drożeją przede wszystkim duże, spójne bloki mocy skonfigurowane pod trening o dużej przepustowości, „czasem bardzo mocno” (tłumaczenie redakcji).",
      },
      {
        type: "p",
        text: "Tego samego dnia Musk dodał, że Google chce wynająć od SpaceX więcej mocy. „Nie jestem pewien, kto kupi więcej, ale Google wyraziło zainteresowanie wynajmem większej mocy obliczeniowej od nas” ([wpis Muska](https://x.com/elonmusk/status/2126569877221621795), tłumaczenie redakcji). Można się domyślać, że chodzi o rozszerzenie umowy, z której Google korzysta już od kilku miesięcy.",
      },
      {
        type: "p",
        text: "W [zgłoszeniu do SEC z 5 czerwca 2026 r.](https://www.sec.gov/Archives/edgar/data/1181412/000162828026041150/spacexagreementfwp.htm) SpaceX podał, że zawarł z Google LLC umowę na dostęp do mocy obliczeniowej obejmującej około 110 tysięcy układów GPU Nvidii oraz procesory, pamięć i powiązane komponenty. Google ma płacić 920 milionów dolarów miesięcznie, czyli ok. 3,75 mld zł według kursu średniego NBP z 27 listopada 2026 r., od października 2026 r. do czerwca 2029 r. Do września 2026 r. moc miała być uruchamiana stopniowo, przy niższej opłacie. Tę umowę opisał też [Reuters](https://finance.yahoo.com/sectors/technology/articles/spacex-signs-cloud-deal-google-185448763.html). Według agencji łączna wartość umów SpaceX z Anthropic i Google przekracza 70 miliardów dolarów (ok. 285 mld zł), o ile nie zostaną wcześniej wypowiedziane.",
      },
      {
        type: "p",
        text: "W tle stoi [finansowanie naziemnych układów GPU](https://muskonomia.pl/blog/apollo-goldman-44-mld-gpu-spacex). 20 listopada 2026 r. [Apollo i Goldman Sachs](https://ir.apollo.com/news-events/press-releases/detail/662/apollo-and-goldman-sachs-announce-pricing-of-44-billion) wyceniły około 44 miliardy dolarów (ok. 179 mld zł) not senioralnych i podporządkowanych na zakup układów NVIDIA Vera Rubin i powiązanego sprzętu dla SpaceX. Transza została przewyższona popytem i powiększona. To, jak podają obie firmy, największe dotychczas finansowanie GPU. Harmonogramy leasingu mają ruszyć po dostawie sprzętu w pierwszej połowie 2027 r. Głównymi inwestorami w tej transzy są fundusze i rachunki BlackRock, Goldman Sachs Asset Management oraz rachunki kapitałowe doradzane przez KKR.",
      },
      {
        type: "p",
        text: "Po 31 grudnia 2026 r. każda ze stron umowy z Google może ją wypowiedzieć z 90-dniowym wyprzedzeniem, zgodnie ze zgłoszeniem SpaceX do SEC.",
      },
      { type: "h3", text: "Źródła" },
      {
        type: "ul",
        items: [
          "[SpaceX, zgłoszenie do SEC (FWP), 5.06.2026](https://www.sec.gov/Archives/edgar/data/1181412/000162828026041150/spacexagreementfwp.htm)",
          "[Reuters, umowa SpaceX z Google, 5.06.2026 (przedruk Yahoo Finance)](https://finance.yahoo.com/sectors/technology/articles/spacex-signs-cloud-deal-google-185448763.html)",
          "[Apollo i Goldman Sachs, wycena 44 mld USD, 20.11.2026](https://ir.apollo.com/news-events/press-releases/detail/662/apollo-and-goldman-sachs-announce-pricing-of-44-billion)",
          "[Apollo i Goldman Sachs wyceniły 44 miliardy dolarów na naziemne GPU SpaceX](https://muskonomia.pl/blog/apollo-goldman-44-mld-gpu-spacex)",
          "Kurs średni NBP, tabela 231/A/NBP/2026 z 27.11.2026: 4,0754 zł za 1 USD",
        ],
      },
    ],
  },
];
