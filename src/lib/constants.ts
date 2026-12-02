/**
 * Centrale praktijkinformatie — één plek om gegevens te wijzigen.
 * Alle pagina's halen hun data hier vandaan.
 */

/** Verhuis is afgerond sinds 1 oktober 2026 — tijdelijke boodschap op de homepage */
export const RELOCATION = {
  date: "1 oktober 2026",
  notice:
    "We zijn verhuisd! Sinds 1 oktober 2026 vindt u ons op Dorpstraat 60 in Semmerzake.",
  noticeDetail:
    "Alle consultaties vinden plaats op Dorpstraat 60, 9890 Semmerzake. Ons telefoonnummer is 09 311 87 27. Op het voormalige adres Opperweg 23 vinden geen consultaties meer plaats.",
  futureLocation:
    "In de toekomst zal onze praktijk verder uitbreiden in de volledig vernieuwde site van Schoenen Fami.",
} as const;

export const PRACTICE = {
  name: "Huisartsenpraktijk Semmerzake",
  shortName: "HAPSEM",
  tagline: "Persoonlijke huisartsenzorg en sportgeneeskunde in Semmerzake",
  address: {
    street: "Dorpstraat 60",
    postal: "9890 Semmerzake",
    country: "België",
    full: "Dorpstraat 60, 9890 Semmerzake, België",
    label: "Praktijklocatie",
  },
  /** Voormalig consultatieadres — enkel nog vermelden in expliciete verhuisboodschap */
  formerAddress: {
    street: "Opperweg 23",
    postal: "9890 Gavere",
    country: "België",
    full: "Opperweg 23, 9890 Gavere",
  },
  phone: "09 311 87 27",
  phoneHref: "tel:+3293118727",
  email: "info@huisartsenpraktijksemmerzake.be",
  emailHref: "mailto:info@huisartsenpraktijksemmerzake.be",
} as const;

/** Productiedomein — canonieke www-versie voor canonicals, sitemap en structured data */
export const SITE_URL = "https://www.huisartsenpraktijksemmerzake.be";

/** GPS-coördinaten Dorpstraat 60, 9890 Semmerzake (centrum Semmerzake) */
export const PRACTICE_GEO = {
  latitude: 50.94278,
  longitude: 3.66306,
} as const;

/** Medici — officiële link voor alle online afspraken */
export const MEDICI_APPOINTMENT_URL =
  "https://www.mtc-it4.be/patient/index.html#/appointments/day/bjNkcWkyQmFRMkpDVTRFNndleFgzTEg2UjB3RDlUcm5GS2RxUEpDcUtPZW9BSXJoMWVvNFJzakxua202b1YwaQ==";

/** Online afspraken diëtiste Audrey Vanwetter (Salonized) */
export const DIETITIAN_APPOINTMENT_URL =
  "https://het-power-plan.salonized.com/widget_bookings/new";

export const HELENA_URL = "https://helena.care/";

/** Uitgebreid profiel Dr. Michiel Vercruysse */
export const DR_MICHEL_VERCRUYSSE = {
  name: "Dr. Michiel Vercruysse",
  role: "Huisarts",
  image: "/images/michiel-vercruysse.webp",
  imageThumb: "/images/michiel-vercruysse-thumb.webp",
  imageAlt: "Dr. Michiel Vercruysse, huisarts te Semmerzake",
  paragraphs: [
    "In 2020 behaalde ik mijn diploma Geneeskunde aan de Universiteit Gent. Vervolgens volgde ik mijn opleiding tot huisarts in Sijsele en Gent. Sinds 2023 ben ik als vaste huisarts verbonden aan Huisartsenpraktijk Semmerzake.",
    "De huisartsgeneeskunde spreekt mij aan door de combinatie van medische uitdaging, persoonlijk contact en langdurige begeleiding van patiënten. Ik hecht veel belang aan open communicatie en een vertrouwensrelatie, zodat u met al uw vragen en bezorgdheden bij mij terecht kunt. De brede waaier aan medische problematieken binnen de eerstelijnszorg maakt het vak bijzonder boeiend en afwisselend.",
    "Mijn interesse gaat uit naar alle aspecten van de huisartsgeneeskunde, met bijzondere aandacht voor preventieve gezondheidszorg, cardiovasculaire risicofactoren en een persoonlijke, patiëntgerichte aanpak.",
    "Naast mijn werk als huisarts ben ik een fervent sportliefhebber. Gedurende vele jaren speelde ik basketbal in clubverband, een sport waarin samenwerking, engagement en teamspirit centraal staan. Ook buiten de praktijk besteed ik graag tijd aan familie en vrienden.",
    "Samen met mijn echtgenote Iris ben ik trotse ouder van onze dochters Jutta en Sienna. Het gezinsleven vormt een belangrijke bron van energie en inspiratie, en helpt mij dagelijks om met betrokkenheid en empathie klaar te staan voor mijn patiënten.",
  ],
} as const;

/** Uitgebreid profiel Dr. Loïck Vanwetter */
export const DR_LOICK_VANWETTER = {
  name: "Dr. Loïck Vanwetter",
  role: "Huisarts",
  image: "/images/loick-vanwetter.webp",
  imageThumb: "/images/loick-vanwetter-thumb.webp",
  imageAlt: "Dr. Loïck Vanwetter, huisarts te Semmerzake",
  paragraphs: [
    "In 2021 behaalde ik mijn diploma Geneeskunde aan de Universiteit Gent. Daarna volgde ik mijn opleiding tot huisarts, zowel binnen HAPSEM bij dr. Lauwerier als in Gent. Sinds eind 2024 ben ik als vaste huisarts verbonden aan Huisartsenpraktijk Semmerzake.",
    "Wat mij zo aanspreekt in de huisartsgeneeskunde is de veelzijdigheid van het vak. Geen enkele dag is dezelfde, en ik krijg de kans om mensen te begeleiden in verschillende fases van hun leven. Net die combinatie van medische uitdaging en het opbouwen van een langdurige vertrouwensrelatie maakt voor mij huisartsgeneeskunde zo bijzonder.",
    "Ik vind het belangrijk om samen met patiënten naar een oplossing te zoeken die niet alleen medisch correct is, maar ook aansluit bij hun persoonlijke situatie en verwachtingen. Heldere communicatie, wederzijds vertrouwen en een persoonlijke aanpak vormen daarbij de basis. Ik wil een toegankelijk aanspreekpunt zijn voor al uw gezondheidsvragen, groot of klein.",
    "Mijn interesse strekt zich uit over de volledige breedte van de huisartsgeneeskunde. Daarbij heb ik bijzondere aandacht voor preventieve gezondheidszorg, leefstijlgerelateerde aandoeningen en het belang van een gezonde levensstijl. Ik geloof dat kleine, haalbare veranderingen vaak een grote impact kunnen hebben op gezondheid en welzijn op lange termijn.",
    "Naast mijn werk als huisarts ben ik een gepassioneerd sporter. Hockey maakt al sinds mijn jeugd een belangrijk deel uit van mijn leven. Na jarenlang op het hoogste clubniveau in België te hebben gespeeld, ben ik vandaag nog steeds actief bij Indiana De Pinte. De waarden die ik daar leerde — teamwork, discipline, engagement en respect — vormen ook in mijn werk als huisarts een belangrijke leidraad. Samen met mijn partner en onze twee kinderen geniet ik daarnaast van de kleine en grote momenten die het gezinsleven zo bijzonder maken.",
  ],
} as const;

/** Volgorde van uitgebreide huisartsenprofielen op de teampagina */
export const CONSULTING_DOCTOR_PROFILES = [
  DR_MICHEL_VERCRUYSSE,
  DR_LOICK_VANWETTER,
] as const;

export type ConsultingDoctor = {
  name: string;
  role: string;
  description: string;
  image?: string;
  imageAlt?: string;
};

/** Actief consulterende huisartsen — online afspraken en nieuwe patiënten */
export const CONSULTING_DOCTORS: ConsultingDoctor[] = [
  {
    name: DR_MICHEL_VERCRUYSSE.name,
    role: DR_MICHEL_VERCRUYSSE.role,
    description:
      "Vaste huisarts sinds 2023. Persoonlijke, patiëntgerichte aanpak met aandacht voor preventieve zorg.",
    image: DR_MICHEL_VERCRUYSSE.imageThumb,
    imageAlt: DR_MICHEL_VERCRUYSSE.imageAlt,
  },
  {
    name: DR_LOICK_VANWETTER.name,
    role: DR_LOICK_VANWETTER.role,
    description:
      "Vaste huisarts sinds 2024. Laagdrempelig aanspreekpunt met aandacht voor preventieve zorg.",
    image: DR_LOICK_VANWETTER.imageThumb,
    imageAlt: DR_LOICK_VANWETTER.imageAlt,
  },
];

/** Dr. Dirk Lauwerier — geen gewone consultaties meer sinds oktober 2026 */
export const FORMER_CONSULTING_DOCTOR = {
  name: "Dr. Dirk Lauwerier",
  role: "Huisbezoeken (bestaande patiënten)",
  note:
    "Dr. Dirk Lauwerier voert enkel nog huisbezoeken uit voor zijn bestaande patiënten en houdt geen consultaties meer in de praktijk.",
} as const;

/** Sportarts — sinds 1 oktober 2026 */
export const SPORT_DOCTOR = {
  name: "Dr. Gianni Faelens",
  role: "Sportarts · Keuringsarts · Duikarts",
  image: "/images/gianni-faelens.webp",
  imageThumb: "/images/gianni-faelens-thumb.webp",
  imageCredit: "Foto: HERO Edegem",
  intro:
    "Sinds 1 oktober 2026 is Dr. Gianni Faelens verbonden aan onze praktijk als sportarts, keuringsarts en duikarts.",
  description:
    "Binnen onze praktijk richt hij zich op sportgeneeskunde, blessurepreventie, sportmedische keuringen en de begeleiding van zowel recreatieve als competitieve sporters.",
  disclaimer:
    "Dr. Faelens voert binnen onze praktijk geen consultaties algemene huisartsgeneeskunde uit.",
  services: [
    "Inspanningstesten",
    "Bloedanalyses",
    "Sportmedische keuringen",
    "Duikmedische keuringen",
    "Diagnostiek van sportletsels met echografie",
    "Injecties onder echografie, waaronder hyaluronzuur en PRP",
    "Shockwave-therapie (ESWT)",
    "Preventie van sportblessures",
    "Advies rond veilige en doelgerichte training",
  ],
  summary:
    "U kan bij hem terecht voor sportmedische consultaties, blessurepreventie, sportletsels, inspanningsadvies en sportgerelateerde onderzoeken.",
  /** Remgeld — bedragen die de patiënt zelf betaalt */
  fees: [
    { label: "Consultatie", amount: "€ 19 remgeld" },
    { label: "Consultatie met echografie", amount: "€ 29 remgeld" },
    { label: "Consultatie met shockwave-therapie", amount: "€ 60 remgeld" },
    {
      label: "Consultatie met infiltratie",
      amount: "€ 35 – 75 remgeld",
      note: "Afhankelijk van het geïnjecteerde product",
    },
  ],
} as const;

export type TeamExtraMember = {
  name: string;
  role: string;
  /**
   * Korte bio voor compacte kaarten (bv. homepage).
   * Leeg of weggelaten = niet renderen.
   */
  description?: string;
  /** Uitgebreide bio in paragrafen (teampagina) */
  paragraphs?: readonly string[];
  /** Volledige portretfoto (WebP), zelfde aanpak als artsenfoto's */
  image?: string;
  /** Vierkante thumbnail voor teamkaarten / homepage */
  imageThumb?: string;
  imageAlt?: string;
  initials?: string;
  appointmentUrl?: string;
};

/** Alleen een niet-lege bio doorgeven aan UI-componenten */
export function resolveTeamDescription(
  description?: string
): string | undefined {
  const trimmed = description?.trim();
  return trimmed ? trimmed : undefined;
}

/** Justine — onthaal & secretariaat */
export const TEAM_SECRETARY: TeamExtraMember = {
  name: "Justine",
  role: "Onthaal & secretariaat",
  image: "/images/justine.webp",
  imageThumb: "/images/justine-thumb.webp",
  imageAlt: "Justine, onthaal en secretariaat bij Huisartsenpraktijk Semmerzake",
  paragraphs: [
    "Hallo! Ik ben de praktijkassistente/secretaresse van de praktijk en help jullie met veel plezier verder met al jullie vragen.",
    "Ik studeerde orthopedagogie aan de hogeschool in Antwerpen. Ik ben van nature een enthousiast en sociaal persoon en vind het heel belangrijk om mensen te helpen, naar hen te luisteren en hen met een glimlach verder te helpen. Een vriendelijk woordje of een luisterend oor kan soms al een groot verschil maken.",
    "Wat ik het leukste vind aan mijn job? Zonder twijfel het sociale contact! Ik geniet van de fijne gesprekken, de spontane babbeltjes aan het onthaal en het persoonlijke contact met patiënten. Het geeft me veel voldoening om ervoor te zorgen dat iedereen zich welkom en op zijn gemak voelt in onze praktijk.",
    "Naast mijn werk ben ik trotse mama van twee kinderen. In mijn vrije tijd trek ik er graag op uit om samen met vrienden of familie nieuwe plaatsen te ontdekken en mooie reizen te maken. Daarnaast sta ik ook heel graag in de keuken. Ik kook met veel plezier voor anderen, want samen genieten van lekker eten en gezellig samenzijn vind ik heerlijk!",
    "Je kan bij mij terecht voor praktische vragen, het maken van afspraken of gewoon wanneer je wat hulp nodig hebt. Ik help jullie met veel enthousiasme en een glimlach graag verder!",
    "Ik kijk ernaar uit om jullie te ontmoeten.",
  ],
};

/** Diëtiste — na onthaal/secretariaat in het teamoverzicht */
export const TEAM_DIETITIAN: TeamExtraMember = {
  name: "Audrey Vanwetter",
  role: "Diëtiste",
  description:
    "Begeleidt u bij gezonde voedingskeuzes. Preventieve zorg staat centraal in onze praktijk.",
  initials: "AV",
  appointmentUrl: DIETITIAN_APPOINTMENT_URL,
};

/** Volgorde: eerst onthaal/secretariaat, daarna diëtiste */
export const TEAM_EXTRA: TeamExtraMember[] = [
  TEAM_SECRETARY,
  TEAM_DIETITIAN,
];

/** Spreekuren — pas aan indien nodig */
export const OPENING_HOURS = [
  { day: "Maandag", hours: "08:00 – 19:00" },
  { day: "Dinsdag", hours: "08:00 – 19:00" },
  { day: "Woensdag", hours: "08:00 – 19:00" },
  { day: "Donderdag", hours: "08:00 – 19:00" },
  { day: "Vrijdag", hours: "08:00 – 19:00" },
  { day: "Zaterdag", hours: "Gesloten" },
  { day: "Zondag", hours: "Gesloten" },
] as const;

/** Hoofdnavigatie desktop — kernpagina's op topniveau */
export const NAV_PRIMARY = [
  { href: "/", label: "Home" },
  { href: "/over-de-praktijk", label: "Over de praktijk" },
  { href: "/team", label: "Team" },
  { href: "/sportgeneeskunde", label: "Sportgeneeskunde" },
] as const;

/** Servicepagina's — gegroepeerd onder "Voor patiënten" in de desktopnavigatie */
export const NAV_PATIENT_MENU = [
  { href: "/praktische-info", label: "Praktische info" },
  { href: "/videoconsultaties", label: "Videoconsultaties" },
  { href: "/wachtdienst", label: "Wachtdienst" },
  { href: "/helena", label: "Helena laboresultaten" },
  { href: "/faq", label: "Veelgestelde vragen" },
] as const;

/** Volledige lijst — gebruikt in footer en mobiel menu */
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/over-de-praktijk", label: "Over de praktijk" },
  { href: "/team", label: "Team" },
  { href: "/sportgeneeskunde", label: "Sportgeneeskunde" },
  { href: "/praktische-info", label: "Praktische info" },
  { href: "/videoconsultaties", label: "Videoconsultaties" },
  { href: "/wachtdienst", label: "Wachtdienst" },
  { href: "/helena", label: "Helena" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const SEO_KEYWORDS = [
  "huisarts Semmerzake",
  "huisarts Gavere",
  "huisartsenpraktijk Semmerzake",
  "huisartsenpraktijk Gavere",
  "HAPSEM",
  "afspraak huisarts",
  "videoconsultatie",
  "sportarts Semmerzake",
  "sportarts Gavere",
  "sportgeneeskunde Semmerzake",
  "sportkeuring",
  "duikarts",
  "inspanningstest",
  "sportletsels",
  "echografie",
  "Dorpstraat 60",
] as const;

export const USEFUL_NUMBERS = [
  { label: "Algemene huisartsenwachtdienst", number: "1733", href: "tel:1733" },
  { label: "Ziekenhuis spoedgevallen", number: "112", href: "tel:112" },
  { label: "Antigifcentrum", number: "070 245 245", href: "tel:+3270245245" },
  { label: "Zelfmoordlijn", number: "1813", href: "tel:1813" },
] as const;

/** Google Maps — Dorpstraat 60, 9890 Semmerzake */
export const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Dorpstraat+60,+9890+Semmerzake,+Belgi%C3%AB&hl=nl&z=16&output=embed";

export const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Dorpstraat+60,+9890+Semmerzake,+België";
