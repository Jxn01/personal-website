import type { Dict } from "./types";

/**
 * SIDE B — Hungarian.
 * Not a mirror translation: a re-localization. Same facts, same structure,
 * same dry register — written the way a Budapest developer actually talks.
 * Field jargon stays English (lightweight, deploy, production, stb.).
 */
export const hu: Dict = {
  meta: {
    htmlLang: "hu",
    side: "B",
    title: "Oláh Norbert — Kódolok. · JXN-000",
    description:
      "Full-stack fejlesztő Budapesten. Éles rendszerek a React frontendtől a Linux szerverekig — olyanok, amiken emberek nap mint nap átsétálnak.",
  },
  ui: {
    skipToContent: "ugrás a tartalomra",
    sideTooltip: "EN / HU",
    statusLink: "status",
    portraitLabel: "fig.01 · oláh norbert · budapest · duotone",
    trackLabel: "track",
    rollD20: "d20 dobás",
  },
  hero: {
    name: "Oláh Norbert",
    headline: "Kódolok.",
    body: "A hosszabb verzió: full-stack fejlesztő vagyok, olyan éles rendszereket építek és üzemeltetek, amiken emberek nap mint nap szó szerint átsétálnak — a React frontendtől a Linux szerverekig. Rendszerekben gondolkodom, akkor is nyugodt maradok, amikor a production nem, és fontos nekem, milyen érzés használni a kész dolgot.",
    ctas: { work: "munkáim ↓", github: "github →", contact: "kapcsolat →" },
    micro: "épp beléptetőrendszereket tartok életben országszerte.",
  },
  about: {
    title: "RÓLAM",
    paras: [
      "Norbert vagyok, full-stack fejlesztő Budapesten. Napközben az <strong>EverLinken</strong> dolgozom — ez egy beléptető- és parkolórendszer-platform, több száz telepítéssel országszerte; a legnagyobb rendszer több ezer kártyás felhasználót szolgál ki. Az én terepem a kliensoldal és minden, ami köré épül: a React/TypeScript frontend, a mögötte futó Laravel backend, a realtime réteg — és jut bőven a szerveroldali hibakeresésből is, amikor a production rakoncátlankodik.",
      "2024-ben végeztem az ELTE programtervező informatikus szakán; két éve dolgozom fejlesztőként, és jóval régebb óta írok kódot. Az egyetemen rengeteg nyelv megfordult a kezem alatt — C, Haskell, Agda —, de a tanulság nem egy-egy nyelv volt, hanem hogy minden rendszer, és minden rendszer megérthető.",
      "Ami hajt: előbb <em>működjön</em>, aztán legyen <em>jó</em> is — először a hibát javítom ki, utána a részleteket csiszolom, amiket senki nem kért. A kettő együtt ér valamit.",
      "Munkán kívül a saját otthonomnak építek dolgokat: egy kis szervert, a világítást, egy konyhai appot. Lentebb kiderül.",
    ],
  },
  experience: {
    title: "TAPASZTALAT",
    role: "Fejlesztő",
    org: "EverLink",
    dates: "2024 → jelenleg · Budapest",
    intro:
      "Az EverLink beléptető- és parkolórendszereket épít — fizikai infrastruktúrát, szoftveres aggyal. Kártyaolvasók, sorompók, kioszkok, és a platform, ami az egészet összefogja. Kis cég, úgyhogy „majd valaki más” nincs: amit megépítesz, azt üzemelteted is.",
    domainsLead: "Az én asztalom a kliensoldal és minden, ami hozzá tartozik:",
    domains: [
      {
        label: "Frontend",
        body: "a React + TypeScript felület, amit az operátorok nap mint nap nyomkodnak — én húztam fel, és én tartom rendben (TypeScript teljes strict módban).",
      },
      {
        label: "Backend",
        body: "a frontend mögötti Laravel/PHP szolgáltatások — Horizon queue-k, Reverb websocket, Redis, MariaDB.",
      },
      {
        label: "A hálátlan középső réteg",
        body: "build tooling, statikus analízis, CI, meg az a fajta szerver-debugolás, ami nem nézi a munkaköri leírást.",
      },
    ],
    fieldNotesTitle: "Terepjegyzetek",
    fieldNotes: [
      {
        id: "FN-01",
        title: "Mentés, élesben.",
        body: "Helyszíni telepítés egy új ügyfélnél; a deploy közepén a rendszer látványosan összeomlott — az ügyfél szeme láttára, egy olyan céges laptopon, aminek már egy böngésző is sok. Ott helyben, élesben derítettem fel és javítottam a hibát, miközben körülöttem zajlott tovább a telepítés. Működő rendszerrel jöttünk el.",
      },
      {
        id: "FN-02",
        title: "A 970 fájlos refaktor.",
        body: "Egy nagy Laravel kódbázis kinőtte a saját struktúráját — és ~970 PHP fájlt kézzel átpakolni a legbiztosabb recept ezer apró bugra. Inkább az IDE szkriptelhető refaktor-API-jával vezényeltem le az egészet, így minden áthelyezésnél egyben frissült az összes hivatkozás is. Az a fajta munka, amit vagy automatizálsz, vagy bele se kezdesz.",
      },
      {
        id: "FN-03",
        title: "A statikus analízis darálás.",
        body: "A kódbázis a „PHPStan level 2, kétszáz-valahány hiba” szintről indult; ma level 8, tisztán. Nem látványos munka, de a kódbázist azóta sokkal nehezebb elrontani.",
      },
      {
        id: "FN-04",
        title: "Infrastruktúra-tűzoltás.",
        body: "Félrekonfigurált Apache MPM; adatbázis, ami reboot után azért nem indult el, mert egy runtime könyvtár nem élte túl az újraindítást; custom systemd unitok, amiket meg kellett tanítani rendes service-ként viselkedni. Az a fajta probléma, amiből sosem lesz portfólió-screenshot — csak egy rendszer, ami azóta állva marad.",
      },
    ],
  },
  featured: {
    title: "KIEMELT PROJEKTEK",
    projects: [
      {
        catalog: "JXN-001",
        name: "matterlights",
        stack: "Python · Home Assistant · Matter",
        github: "https://github.com/Jxn01/matterlights",
        paras: [
          "Valós idejű képernyő–fény szinkron Matter-izzókra, Home Assistanten keresztül — a SignalRGB-élmény kiterjesztve oda, ahová a SignalRGB nem ér el. Valós időben mintavételezi a képernyőt Windowson és Linuxon (GNOME Wayland), tudja helyette egy LG tévé képét is követni, és teljes egészében Home Assistantből vezérelhető, kézi felülbírálással együtt.",
          "Abból született, hogy a setupom többi része együtt világított a képernyővel, a szoba lámpái viszont nem.",
          "És hogy őszinte legyek — mert inkább elmondom, mint hogy találgatnod kelljen: ez a projekt szinte végig AI-asszisztált fejlesztéssel készült. Nem vagyok Python-fejlesztő, de én terveztem, pontosan tudom, melyik komponens mit csinál és miért, és minden döntést én hoztam. Erről bővebben a 06-os trackben.",
        ],
      },
      {
        catalog: "JXN-002",
        name: "section-cms",
        stack: "PHP, nulláról",
        github: "https://github.com/Jxn01/section-cms",
        paras: [
          "Lightweight, moduláris, SEO-first CMS, vanilla PHP-ban. Se framework, se build step, se akkora dependency-fa, amit külön monitorozni kéne.",
          "Az origin story jobb, mint az elevator pitch: egy (nem fejlesztő) kollégának kellett egy weboldal, amit <em>nélkülem</em> is karban tud tartani — és pontosan egy darab hostingja volt: egy meglévő WordPress-szerver, amit nem akart fizetős VPS-re cserélni. Úgyhogy az egész úgy készült, hogy egy WordPress-host keretei közt is elférjen: vanilla PHP, bemásolod és megy, nulla extra szerverigény.",
          "Egyben csendes bizonyíték is arra, hogy értem, mit csinálnak a frameworkök a motorháztető alatt. A Laravel fizeti a számlákat; ez mutatja meg, hogy azt is tudom, <em>miért</em>.",
        ],
      },
      {
        catalog: "JXN-003",
        name: "algoritmizator",
        stack: "Laravel · PHP",
        github: "https://github.com/Jxn01/algoritmizator",
        paras: [
          "Gamifikált webes platform algoritmusok és adatszerkezetek tanulásához. A BSc-szakdolgozatom — és az a projekt, amin megtanultam full-stack webfejleszteni, mert amikor nekiálltam, még nem tudtam. Választottam témát, választottam stacket, a tananyagot meg diktálta a szükség. A kódbázison látszik, ahogy egy fejlesztő élő adásban összerakja magát — és ezt direkt hagytam így.",
        ],
      },
    ],
  },
  more: {
    title: "TOVÁBBI PROJEKTEK",
    projects: [
      {
        catalog: "JXN-004",
        name: "minecraft-server-utilities",
        stack: "Python (korábban zsh)",
        github: "https://github.com/Jxn01/minecraft-server-utilities",
        body: "Egyetlen zsh-scriptként indult, ami <code>screen</code> és <code>say</code> parancsokkal pátyolgatott egy Minecraft-szervert. Mára Python szerverkezelő csomag: automata újraindítás crash után, ütemezett restartok, backupok. Ma egy kisebb szerverflottát futtat az otthoni szerveremen.",
      },
      {
        catalog: "JXN-005",
        name: "citybuilder",
        stack: "Java · egyetemi csapatprojekt",
        github: "https://github.com/Jxn01/citybuilder",
        body: "Kis SimCity-szerű játék, csapatban, szoftvertechnológia tárgyra. A teljesség kedvéért szerepel itt.",
      },
      {
        catalog: "JXN-006",
        name: "elte-ik-proginf-bsc",
        stack: "Minden, egyszerre",
        github: "https://github.com/Jxn01/elte-ik-proginf-bsc",
        body: "Hat félévnyi ELTE-s munka egy archívumban: C, C++, Java, Haskell, Erlang, Agda, Python, R, SQL és még jó pár dolog. A 07-es track „láttam már” listájának bizonylatai.",
      },
      {
        catalog: "JXN-007",
        name: "ambience-rgb",
        stack: "Python · OpenRGB · USB HID",
        github: "https://github.com/Jxn01/ambience-rgb",
        body: "A matterlights párja a gépház belsejéhez: ugyanazok a színek 207 LED-en, hét vezérlőn és egy hangprojektor fénycsíkján, Linuxon és Windowson. OpenRGB-eszközök az SDK-n át, plusz egy saját raw-HID driver egy Corsair Commander Core-hoz, amit az OpenRGB nem tudott meghajtani.",
      },
      {
        catalog: "JXN-008",
        name: "ha-katana",
        stack: "Python · Home Assistant · Bluetooth LE",
        github: "https://github.com/Jxn01/ha-katana",
        body: "Home Assistant integráció a Sound Blaster Katana V2X hangprojektorhoz, a Creative telefonos appja helyett. Minden parancs egy, a hivatalos appból elkapott és visszafejtett bájtsorozat; a protokolljegyzetek, minden opkódhoz bizonyítékkal, a repóban vannak.",
      },
      {
        catalog: "JXN-009",
        name: "windows-vm",
        stack: "Python · KVM · libvirt",
        github: "https://github.com/Jxn01/windows-vm",
        body: "A valódi, dual bootos Windows-telepítésemet indítja VM-ként Linux alól, biztonságosan: csak a Windows saját partícióit látó lemez, egy veszélyes indítást megtagadó pre-flight, és egy INACCESSIBLE_BOOT_DEVICE összeomlás leírása, ami végül partíciószámozásnak bizonyult.",
      },
      {
        catalog: "JXN-010",
        name: "jxn-kitchen",
        stack: "Python · FastAPI · Svelte 5 · Go",
        github: "https://github.com/Jxn01/jxn-kitchen",
        body: "A konyhám falán futó érintős app egy teljesen gluténmentes konyhához: receptek linkről vagy szkennelt oldalról, mindegyikhez a biztonságos oldalra tévedő gluténvizsgálat; kamra, a Home Assistanttal szinkronizált bevásárlólista, időzítők, fűszerkeverék- és szószmotor. Offline is működik, egy kis Go-agent pedig egy régi windowsos gépből önmagát gyógyító kioszkot csinál.",
      },
    ],
    labTitle: "A laborban",
    lab: [
      {
        name: "Ez az oldal.",
        body: "A portfólió, amit épp nézel: saját tervezés, saját build, és egy szintén általam összerakott otthoni szerveren fut (Debian, Caddy, Home Assistant VM-ben, privát fájlszerver).",
      },
      {
        name: "A Számológép.",
        href: "https://calc.jxn.hu",
        body: "Mindenki első projektje egy számológép; az enyém az utolsó lesz. Szándékosan túltervezett, és addig folytatom, amíg be nem bizonyítja az Euler-tételt. Határidő nincs.",
      },
    ],
  },
  ai: {
    title: "AI: AHOGY TÉNYLEG HASZNÁLOM",
    paras: [
      "Nap mint nap fejlesztek AI-agentekkel, és erről inkább beszélek nyíltan, mint hogy úgy csináljak, mintha nem így lenne.",
      "Az álláspontom: <strong>az AI-asszisztált fejlesztés egy skill — és ez a skill nem a promptírás, hanem az architektúra.</strong> Kontextusmenedzsment; annak ismerete, hogy mit lehet egy modellre rábízni és mit nem; a probléma ellenőrizhető darabokra bontása; az output kritikus olvasása; és a rendszer olyan mély értése, hogy kiszúrd, amikor a modell magabiztosan téved. Kódot kérni bárki tud. Tudni, hogy <em>mit kérj, milyen sorrendben, milyen megkötésekkel, és hogyan ellenőrizd</em> — az a szakma.",
      "A saját stackemben — Laravel, React, TypeScript — minden sort elolvasok és értek, ami élesbe megy. Az agent gyorsít; a tervezés és az ellenőrzés az enyém. A stackemen kívül egyenesen: az otthoni projektjeim (matterlights, ambience-rgb, ha-katana, windows-vm és a többi) szinte teljes egészében agentic fejlesztéssel készülnek, olyan nyelveken, amiket nem írok folyékonyan. A rendszereket akkor is én tervezem, tudom, mit csinál minden komponens, és az architekturális döntések az enyémek. Amit nem csinálok: nem kézzel írom a Pythont — az eredmény viszont működő szoftver, amire enélkül nem jutna időm.",
      "Amiben viszont <em>nem</em> hiszek: beírni a promptba, hogy „ne hibázz”, és várni a bugmentes kódot. A modell az ítélőképességet sokszorozza, nem helyettesíti.",
      "A toolchain, ha valakit érdekel: Claude Code napi szinten, más modellek és eszközök feladattól függően. Otthon saját vason helyi modelleket is futtatok, mert egy eszköz korlátait úgy ismered meg igazán, ha magad üzemelteted.",
    ],
  },
  stack: {
    title: "STACK",
    tiers: [
      {
        name: "Napi szinten",
        intro: "A production stack. Ezekkel szállítok minden nap, és ezekért felelek, ha eltörnek.",
        items: [
          "PHP",
          "Laravel",
          "React",
          "TypeScript",
          "MariaDB",
          "Redis",
          "Laravel Horizon",
          "Reverb (websockets)",
          "Apache",
          "Linux (Debian szerverek, Arch munkaállomás)",
          "Vite",
          "PHPStan/Larastan",
          "Git + GitLab CI",
        ],
      },
      {
        name: "Magabiztosan",
        intro: "Valós projektekben használtam, csak nem minden nap.",
        items: [
          "Python",
          "Java",
          "Bash/zsh",
          "systemd és általános szerveradminisztráció",
          "Home Assistant",
          "SQL az ORM-en túl",
        ],
      },
      {
        name: "Láttam már",
        intro:
          'Hat félév ELTE IK alatt mindegyik megfordult a kezem alatt — a bizonylatok <a href="https://github.com/Jxn01/elte-ik-proginf-bsc">az archívumban</a>.',
        items: [
          "C",
          "C++",
          "Haskell",
          "Erlang",
          "Agda (típuselmélet)",
          "R",
          "SageMath (kriptográfia)",
          "Hadoop MapReduce",
          "Spark",
          "PowerShell",
          "socket programozás",
          "neurális hálók",
          "konkurens programozás Javában",
        ],
      },
    ],
    closing:
      "A „láttam már” pontosan ennyit jelent: nem folyékonyságot, csak annyi rálátást, hogy a következő stack sose legyen akadály.",
  },
  offclock: {
    title: "MUNKAIDŐN KÍVÜL",
    items: [
      {
        label: "Souls-játékok",
        body: "Dark Souls, Elden Ring, Hollow Knight és Silksong: nehéz, de fair játékok.",
      },
      {
        label: "Warframe",
        body: "~3000 óra, és nem állok meg.",
      },
      {
        label: "CRT-sarok",
        body: "Egy PS2 egy Sony Trinitronon, ahogy ezeket a játékokat látni kell.",
      },
      {
        label: "D&D",
        body: "Jelenleg egy kaotikus-semleges gnóm artificert tolok, akinek Gloria nevű ágyúja van. Többévnyi DM-elés után jólesik játékosnak lenni.",
      },
      {
        label: "Okosotthon",
        body: "A lakást Home Assistant viszi, egy kis Debian szerveren, amit ehhez raktam össze. A lámpák és a gép házfényei követik a képernyőt — lásd JXN-001 és JXN-007.",
      },
      {
        label: "Hip-hop és sneakerek",
        body: "Aranykori hip-hop mindkét partról, mindig szól valami; ugyanaz a részletmánia a cipőspolcon is.",
      },
      {
        label: "Lokális AI",
        body: "Egy RTX 5090 helyi modellekkel: LLM-ek, kép- és videógenerálás. Félig labor, félig hobbi.",
      },
    ],
  },
  now: {
    title: "MOST",
    lead: "Éppen most:",
    items: [
      "Egyre több saját eszközömet költöztetem az otthoni szerverre",
      "Tervezem a számológépet",
      "Sorozatban halok meg ebben: %GAME%",
    ],
    spinningLabel: "most pörög:",
    lastUpdatedLabel: "Utolsó frissítés:",
  },
  contact: {
    title: "KAPCSOLAT",
    lead: "Írj rám.",
    body: "Találtál valami érdekeset, vagy beszélnél egy projektről? Írj nyugodtan.",
    emailLabel: "Email",
    emailPlaceholder: "[PLACEHOLDER — email]",
    closing: "Aktívan nem keresek munkát — de az érdekes problémák nálam mindig sorban elöl vannak.",
  },
  footer: {
    lines: [
      "készítette és hangmérnökölte: Oláh Norbert",
      "felvétel: Budapest · keverés: gépekkel · master: kézzel",
      "se cookie · se tracker · se skill bar",
    ],
  },
  tracks: {
    titles: [
      "INTRO",
      "RÓLAM",
      "TAPASZTALAT",
      "KIEMELT PROJEKTEK",
      "TOVÁBBI PROJEKTEK",
      "AI: AHOGY TÉNYLEG HASZNÁLOM",
      "STACK",
      "MUNKAIDŐN KÍVÜL",
      "MOST",
      "KAPCSOLAT",
    ],
  },
};
