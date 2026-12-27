import type { Post } from "./posts";

export const postsPatentSpacexLaseryStarlinkMobile: Post[] = [
  {
    slug: "patent-spacex-lasery-starlink-mobile",
    kicker: "Starlink",
    topic: "spacex",
    title: "SpaceX dostało patent na laserowe odciążanie ruchu Starlink Mobile",
    excerpt:
      "SpaceX dostało patent USA nr 12 840 793 na system, w którym satelity Starlink Mobile przekazują nadmiar ruchu z telefonów przez łącza laserowe zwykłym satelitom Starlink z wolną przepustowością na łączu z Ziemią.",
    date: "26 grudnia 2026",
    isoDate: "2026-12-26",
    img: "/img/okladka-patent-spacex-lasery-starlink-mobile-1600x900.jpg",
    credit: "Satelita Starlink Mobile nad Ziemią. Grafika: Starlink",
    xPostId: "2137198743447359637",
    body: [
      {
        type: "p",
        text: "Amerykański urząd patentowy przyznał SpaceX 22 grudnia 2026 roku patent nr 12 840 793 ([Google Patents](https://patents.google.com/patent/US12840793B1/en)). Dokument opisuje sposób, w jaki satelity obsługujące zwykłe telefony mogą przekazywać część ruchu przez łącza laserowe innym satelitom Starlink, które mają wolną przepustowość na łączu z Ziemią. Zgłoszenie wpłynęło 1 maja 2024 roku, a jego autorami są Douglas Tallmadge, Adam Svetec i Daniel A. Dueri.",
      },
      { type: "h3", text: "Jak telefon łączy się z satelitą" },
      {
        type: "p",
        text: "Starlink Mobile działa jak stacja bazowa na orbicie. Zwykły telefon zgodny z LTE łączy się bezpośrednio z satelitą, gdy znajduje się poza zasięgiem naziemnych nadajników i ma nad sobą otwarte niebo. Satelita musi jednak przesłać odebrane dane dalej, do stacji naziemnej połączonej z siecią operatora komórkowego. To połączenie satelity z Ziemią patent nazywa łączem zwrotnym i to właśnie ono może się zapchać. Nad zatłoczonym obszarem satelita może odebrać od telefonów więcej danych, niż jest w stanie sam wysłać na Ziemię.",
      },
      {
        type: "img",
        src: "/img/grafika-1-schemat-laserowe-odciazanie-starlink-mobile-1600x900.jpg",
        alt: "Jak patent SpaceX odciąża ruch Starlink Mobile",
        caption: "Jak patent SpaceX odciąża ruch Starlink Mobile. Grafika: muskonomia.pl",
      },
      { type: "h3", text: "Laser jako druga droga na Ziemię" },
      {
        type: "p",
        text: "Patent dzieli konstelację na dwie grupy. Pierwsza to satelity Direct-to-Cell, czyli dzisiejsze satelity Starlink Mobile, wyposażone w antenę do łączności z telefonami i w terminal laserowy. Druga to satelity, które patent określa jako sieciowe. Nie łączą się bezpośrednio z telefonami, ale mają własne łącza ze stacjami naziemnymi i również są wyposażone w terminale laserowe. W praktyce chodzi o zwykłe satelity szerokopasmowe Starlink, także te, które dostarczają internet domowy.",
      },
      {
        type: "p",
        text: "Gdy łącze satelity do telefonów ze stacją naziemną jest zajęte, satelita może przekazać część albo całość swojego ruchu zwrotnego innemu satelicie przez łącze laserowe. Drugi satelita odbiera te dane i wysyła je do stacji naziemnej, korzystając z wolnej przepustowości własnego łącza z Ziemią. Stamtąd dane trafiają do sieci operatora komórkowego. Odpowiedź dla telefonu wraca tą samą drogą w odwrotnym kierunku, przez zwykłego satelitę i łącze laserowe do satelity Starlink Mobile, który wysyła ją do telefonu. Sam telefon nie potrzebuje żadnego dodatkowego wyposażenia, bo z satelitą rozmawia przez zwykłe radio komórkowe.",
      },
      {
        type: "p",
        text: "Jeśli między dwoma satelitami nie ma bezpośredniego połączenia, dane mogą przejść przez trzeciego satelitę w siatce. Patent przewiduje też, że satelita do telefonów może rozdzielić nadmiar ruchu między kilka zwykłych satelitów, jeśli jeden z nich nie przyjmie całości.",
      },
      {
        type: "img",
        src: "/img/zdjecie-2-patent-us12840793-fig-1a-1600x900.jpg",
        alt: "Rysunek FIG. 1A z patentu US 12,840,793: telefon łączy się z satelitą 102A, a dane mogą trafić do stacji naziemnej bezpośrednio albo przez satelitę 102B",
        caption:
          "Rysunek FIG. 1A z patentu US 12,840,793: telefon łączy się z satelitą 102A, a dane mogą trafić do stacji naziemnej bezpośrednio albo przez satelitę 102B. Źródło: USPTO",
      },
      { type: "h3", text: "Satelity same dzielą się ruchem" },
      {
        type: "p",
        text: "Najważniejszą częścią patentu jest sposób, w jaki satelity ustalają, kto przejmie ruch. Zwykły satelita może wysłać satelitom do telefonów informację o tym, ile wolnej przepustowości ma na łączu z Ziemią. Satelita do telefonów może też sam zapytać sąsiada o wolną pojemność, gdy wykryje, że ruch z telefonów przekracza możliwości jego własnego łącza. Taką wymianę informacji może rozpocząć każda ze stron, okresowo albo w reakcji na zdarzenie wykryte na orbicie.",
      },
      {
        type: "p",
        text: "Dzięki temu ruch przesuwa się bez czekania na polecenie z centrum sterowania na Ziemi albo z sieci operatora. Patent wskazuje, że pozwala to uniknąć opóźnienia, które powstałoby, gdyby satelity musiały najpierw zgłosić problem na Ziemię i czekać na odpowiedź. Sieć może więc szybciej reagować na nagłe skoki ruchu, na przykład podczas imprez masowych albo sytuacji kryzysowych, gdy wiele osób jednocześnie próbuje się połączyć z miejsca bez zasięgu.",
      },
      {
        type: "p",
        text: "W jednym z przykładów patent opisuje konstelację złożoną z co najmniej 2 tys. satelitów do telefonów i co najmniej 7 tys. zwykłych satelitów. W innym przykładzie jest to co najmniej 1 tys. satelitów do telefonów i co najmniej 3,5 tys. zwykłych.",
      },
      {
        type: "img",
        src: "/img/zdjecie-3-patent-us12840793-fig-5-1600x900.jpg",
        alt: "Rysunek FIG. 5 z patentu US 12,840,793: satelita do telefonów 102A obsługuje wiązkami obszar na Ziemi, a drugi satelita 102B przekazuje dane do stacji naziemnej",
        caption:
          "Rysunek FIG. 5 z patentu US 12,840,793: satelita do telefonów 102A obsługuje wiązkami obszar na Ziemi, a drugi satelita 102B przekazuje dane do stacji naziemnej. Źródło: USPTO",
      },
      { type: "h3", text: "Lasery w Starlinku działają już od lat" },
      {
        type: "p",
        text: "Łącza laserowe między satelitami są w Starlinku stosowane od dawna i służą do przesyłania danych internetowych między satelitami bez udziału stacji naziemnych. [Starlink podaje](https://starlink.com/mobile), że satelity Starlink Mobile łączą się laserowo z dowolnym punktem na świecie, a ich integracja z siecią operatora przypomina zwykłego partnera roamingowego. Patent daje tym łączom kolejne zadanie, czyli przenoszenie ruchu z telefonów wtedy, gdy bezpośrednia droga na Ziemię jest przeciążona. Można się domyślać, że SpaceX chce w ten sposób wykorzystać ogromną przepustowość całej konstelacji szerokopasmowej do obsługi telefonów, zamiast rozbudowywać wyłącznie łącza samych satelitów Starlink Mobile.",
      },
      {
        type: "img",
        src: "/img/zdjecie-4-starlink-mobile-v1-v2-spacex-1600x900.jpg",
        alt: "Satelity Starlink Mobile pierwszej i drugiej generacji",
        caption: "Satelity Starlink Mobile pierwszej i drugiej generacji. Grafika: SpaceX",
      },
      { type: "h3", text: "650 satelitów na orbicie i zgoda na 15 tys. kolejnych" },
      {
        type: "p",
        text: "Starlink podaje, że wystrzelił dotąd 650 satelitów Starlink Mobile. 6 października 2026 roku amerykańska Federalna Komisja Łączności zgodziła się na rozmieszczenie 15 tys. satelitów nowej generacji do bezpośredniej łączności z urządzeniami ([Via Satellite](https://www.satellitetoday.com/connectivity/2026/10/07/fcc-grants-spacex-approval-for-15000-direct-to-device-satellites-in-mss-spectrum/)). Mają one pracować na bardzo niskiej orbicie, na wysokości od 326 do 335 km, i korzystać między innymi z pasma przejętego od EchoStar. O tej zgodzie pisaliśmy przy okazji [zakupu przez SpaceX ogólnokrajowego pasma 800 MHz](https://muskonomia.pl/blog/spacex-kupuje-pasmo-800-mhz). Według Starlinka satelity V2 mają zapewnić około 20 razy większą przepustowość niż satelity pierwszej generacji.",
      },
      {
        type: "p",
        text: "Cała konstelacja Starlink liczyła 24 grudnia 2026 roku 11 164 satelity na orbicie, jak wynika z katalogu GCAT Jonathana McDowella ([UpThereStats](https://uptherestats.com/orbit/constellations/starlink)). W sierpniu SpaceX [przekroczyło 11 tys. satelitów Starlink na orbicie](https://muskonomia.pl/blog/spacex-przekroczyl-11000-satelitow-starlink-na-orbicie). Przykład z patentu, czyli co najmniej 2 tys. satelitów do telefonów i co najmniej 7 tys. zwykłych, pokazuje skalę, przy której dzielenie się ruchem między dwiema grupami satelitów ma największy sens. Przy 15 tys. satelitów nowej generacji do telefonów liczba użytkowników i ilość przesyłanych danych mogą wzrosnąć wielokrotnie, a wtedy wolna przepustowość zwykłych satelitów staje się zapasem, z którego sieć może korzystać w szczycie.",
      },
      { type: "h3", text: "Co Starlink Mobile oferuje dzisiaj" },
      {
        type: "p",
        text: "Obecna wersja usługi pozwala wysyłać SMS-y i wiadomości w aplikacjach, korzystać z wybranych aplikacji i udostępniać lokalizację. Rozmowy głosowe działają na razie przez aplikacje, a zwykłe połączenia telefoniczne Starlink zapowiada w przyszłej wersji usługi. Satelity przekazują też bezprzewodowe alerty alarmowe, na razie w Stanach Zjednoczonych, Kanadzie i Japonii.",
      },
      {
        type: "p",
        text: "Starlink wymienia partnerów na sześciu kontynentach, między innymi T-Mobile w USA, gdzie usługa działa jako T-Satellite, Rogersa w Kanadzie, Kyivstar na Ukrainie, MasOrange w Hiszpanii i VMO2 w Wielkiej Brytanii. W październiku [Starlink Mobile połączył ponad 11 mln klientów grupy VEON](https://muskonomia.pl/blog/starlink-mobile-11-mln-klientow-veon) na Ukrainie, w Kazachstanie i w Bangladeszu. W marcu 2026 roku Deutsche Telekom zapowiedziała uruchomienie usługi na satelitach drugiej generacji w 2028 roku w dziesięciu krajach Europy, w tym w Polsce ([CNBC](https://www.cnbc.com/2026/03/02/starlink-deutsche-telekom-partnership.html)).",
      },
      { type: "h3", text: "Źródła" },
      {
        type: "p",
        text: "Google Patents, USPTO, Starlink, Via Satellite, UpThereStats, CNBC, muskonomia.pl",
      },
    ],
  },
];
