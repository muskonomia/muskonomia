import type { Post } from "./posts";

export const postsKyber: Post[] = [
  {
    slug: "nvidia-spacex-kyber-galaxy-szafa-na-orbite",
    kicker: "SpaceX",
    topic: "spacex",
    title: "Nvidia i SpaceX pokazały Kyber Galaxy, półtonową szafę z 72 GPU na orbitę, a Musk obiecuje znacznie wyższą wydajność",
    excerpt:
      "Nvidia i SpaceX pokazały Kyber Galaxy z 72 GPU Rubin i 36 CPU Vera w jednej trzeciej rozmiaru naziemnej szafy. Start w 2027 r. Musk zapowiada znacznie wyższą wydajność, ale nie podaje liczb.",
    date: "3 grudnia 2026",
    isoDate: "2026-12-03",
    img: "/img/nvidia-space-computing-1600x900.jpg",
    credit:
      "Ilustracja poglądowa, nie zdjęcie Kyber Galaxy. Źródło: Nvidia, materiał prasowy (Nvidia Newsroom, 1 grudnia 2026 r.)",
    xPostId: "2128425244541010332",
    body: [
      {
        type: "p",
        text: "[Nvidia i SpaceX](https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex) pokazały 1 grudnia 2026 r. na GTC w Waszyngtonie kosmiczną wersję szafy Vera Rubin NVL72. System łączy 72 GPU Rubin i 36 CPU Vera przez NVLink, a komunikat Nvidii mówi o „tej samej gęstości mocy obliczeniowej co odpowiednik naziemny w jednej trzeciej rozmiaru” (tłumaczenie redakcji). Start zaplanowano na 2027 r., a [Elon Musk](https://x.com/elonmusk/status/2127767663716040768) ocenił: „Wydajność jest znacznie wyższa niż standardowej szafy Vera Rubin. O ile wyższa? Zobaczycie” (tłumaczenie redakcji).",
      },
      {
        type: "p",
        text: "Konstrukcja jest bezkablowa, odporna na promieniowanie i przewiduje odzyskiwanie po błędach spowodowanych cząstkami. Ma trafić do satelitów SpaceX zasilanych w 100 proc. energią słoneczną na niskiej orbicie okołoziemskiej. Ciepło odprowadzają obiegi cieczy i rozkładane radiatory.",
      },
      {
        type: "p",
        text: "Ian Buck z Nvidii, cytowany przez [Reutersa](https://www.investing.com/news/stock-market-news/nvidia-debuts-supercomputer-for-space-data-centers-amid-lawmakers-scrutiny-of-ceo-5057842), powiedział, że szafa jest około trzy razy mniejsza i lżejsza niż naziemna, waży około 0,5 tony i rozmiarem odpowiada typowemu ładunkowi komercyjnego satelity. Eksperci ostrzegają, że orbitalne centra danych są jeszcze lata od realizacji z powodu promieniowania, śmieci orbitalnych, odprowadzania ciepła i opóźnień.",
      },
      {
        type: "p",
        text: "W komunikacie Nvidii Musk ocenił: „Najbardziej opłacalnym ekonomicznie miejscem na moc obliczeniową będzie kosmos. Pełne ponowne użycie Starshipa pozwoli dostarczyć satelity Starmind z superkomputerem na orbitę w skali, która kiedyś wydawała się niewyobrażalna” (tłumaczenie redakcji).",
      },
      {
        type: "p",
        text: "[Autor wpisu @logicrxt](https://x.com/logicrxt/status/2127804005287968792) ułożył hipotezę, skąd mogłaby się wziąć przewaga. Naziemna szafa NVL72 ma [216 TB/s zbiorczej przepustowości NVLink](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/). Oszczędność 1 pikodżula na bit przy tej przepustowości to około 1,73 kW. [Naziemna szafa ma do 227 kW mocy projektowej](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/system-hardware), więc to poniżej 1 proc. Nawet jeśli krótsze połączenia, zasilanie prądem stałym z paneli albo chłodzenie radiacyjne dałyby taką oszczędność, nie tłumaczy to „znacznie wyższej” wydajności. Pozostałe tezy, od wzoru na moc dynamiczną po niższe upływy w niższej temperaturze, są fizycznie poprawne, ale nie mają danych dla Kyber Galaxy. Autor sam nazywa to swoją teorią i czeka na pomiary.",
      },
      {
        type: "p",
        text: "[Strona SpaceX Starmind](https://www.spacex.com/spacexai/starmind) podaje, że satelita AI1 ma ładunek obliczeniowy do 250 kW szczytowo i 175 kW średnio. Architektura ma być niezależna od dostawcy chipów. Musk zapowiadał, że satelita dostanie komputer Vera Rubin NVL72 w wersji SpaceX o mocy 250 kW, jak pisaliśmy w tekście [Superkomputer na Starlinku to jeszcze nie Starmind](https://muskonomia.pl/blog/superkomputer-starlink-to-jeszcze-nie-starmind). 25 listopada [FCC zgodziła się na do miliona satelitów Starmind](https://muskonomia.pl/blog/fcc-zgadza-sie-na-milion-satelitow-starmind), a pierwszy ma znaleźć się na orbicie najpóźniej do 25 listopada 2033 r. 19 listopada Musk mówił, że komputer Starmind będzie miał [mniej więcej ćwierć rozmiaru szafy NVL72 przy tej samej sprawności](https://muskonomia.pl/blog/musk-autonomiczny-model-y-bez-kierownicy), a Nvidia podaje jedną trzecią.",
      },
      {
        type: "p",
        text: "Fabryka Gigasat w Bastrop ma umożliwić produkcję tysięcy satelitów AI najwcześniej od końca 2027 r.",
      },
      { type: "h3", text: "Źródła" },
      {
        type: "p",
        text: "Linki do źródeł są w treści, każdy raz. Poniżej nazwy bez powtórzenia adresów:",
      },
      {
        type: "ul",
        items: [
          "Nvidia, komunikat o Kyber Galaxy, 1.12.2026",
          "Reuters, relacja Iana Bucka i ostrzeżenia ekspertów, 1.12.2026 (przedruk Investing.com)",
          "Wpis Elona Muska o wydajności Kyber Galaxy, 1.12.2026",
          "Komentarz @logicrxt, hipoteza o źródle przewagi, 1.12.2026",
          "Nvidia, strona produktu Vera Rubin NVL72 (216 TB/s)",
          "Nvidia, dokumentacja szafy NVL72 (do 227 kW)",
          "SpaceX, strona Starmind (250 kW / 175 kW, Gigasat)",
          "FCC zatwierdziło Starmind",
          "Superkomputer na Starlinku to jeszcze nie Starmind",
          "Musk o ćwierci rozmiaru szafy NVL72 (19.11.2026)",
        ],
      },
    ],
  },
];
