import type { Texts } from "./types";

export const fi: Texts = {
  common: { days_one: "{{count}} päivä", days_other: "{{count}} päivää" },
  settings: {
    title: "Asetukset",
    language: "Kieli",
    data: "Omat tietosi",
    export: "Vie",
    import: "Tuo",
    imported: "Tietosi on tuotu.",
    importFailed: "Tuonti epäonnistui",
    starUs: "Anna tähti",
    whatsNew: "Mitä uutta?",
  },
  welcome: {
    title: "Tervetuloa sovellukseen",
    lastPeriod: "Merkitään viimeisten\nkuukautistesi päivä:",
    usedBefore: "Oletko käyttänyt Periä ennen?",
    import: "Tuo tiedot",
    initializing: "Alustetaan...",
    calculating: "Lasketaan...",
    done: "Valmis",
  },
  footer: {
    swipeToReturn: "Palaa pyyhkäisemällä",
    swipeToContinue: "Jatka pyyhkäisemällä",
  },
  apps: {
    periodStatus: {
      phases: {
        menstrual: "Kuukautiset",
        follicular: "Follikulaarivaihe",
        ovulation: "Ovulaatio",
        luteal: "Luteaalivaihe",
      },
      noData:
        "Lähtölaskenta ja ennusteet alkavat, kun olet merkinnyt ensimmäiset kuukautiset.",
      delay: "Myöhässä",
      period: "Kuukautiset",
      periodIn: "Kuukautisten alkuun",
      dayNumber_ordinal_one: "{{count}}. päivä",
      dayNumber_ordinal_two: "{{count}}. päivä",
      dayNumber_ordinal_few: "{{count}}. päivä",
      dayNumber_ordinal_other: "{{count}}. päivä",
      today: "Tänään",
      tomorrow: "Huomenna",
      noPrediction: "Ei ennustetta",
      currentPhase: "Nykyinen vaihe",
      currentPhaseInfo: "Kierron vaihe, jossa olet nyt.",
      pregnancyChance: "Raskauden todennäköisyys",
      pregnancyChanceInfo:
        "Kuinka todennäköisesti voit tulla raskaaksi juuri nyt.",
      high: "Suuri",
      low: "Pieni",
      about: "Tietoa: {{label}}",
    },
    cycleInfo: {
      title: "Kierto",
      startedOn: "Alkoi {{date}}",
      dayOfCycle: "Kierron päivä",
      cycleLength: "Kierron kesto",
      periodLength: "Kuukautisten kesto",
      statistics: "Tilastot",
      cycleLasted_one: "Kierto kesti {{count}} päivän",
      cycleLasted_other: "Kierto kesti {{count}} päivää",
      daysOf: {
        menstrual_one: "Kuukautiset: {{count}} päivä",
        menstrual_other: "Kuukautiset: {{count}} päivää",
        follicular_one: "Follikulaarivaihe: {{count}} päivä",
        follicular_other: "Follikulaarivaihe: {{count}} päivää",
        ovulation_one: "Ovulaatio: {{count}} päivä",
        ovulation_other: "Ovulaatio: {{count}} päivää",
        luteal_one: "Luteaalivaihe: {{count}} päivä",
        luteal_other: "Luteaalivaihe: {{count}} päivää",
      },
      noData: "Kiertosi näkyy tässä, kun kuukautiset on merkitty.",
    },
    phaseInfo: {
      about: "Tietoa vaiheesta",
      frequentSymptoms: "Tyypilliset oireet",
      showMore: "Näytä lisää",
      showLess: "Näytä vähemmän",
      delay: "myöhässä {{days}}",
      daysLeft: "jäljellä {{days}}",
      inDays: "alkuun {{days}}",
      endsAnyTime: "päättyy minä hetkenä hyvänsä",
      anyTime: "minä hetkenä hyvänsä",
      willBeEstimated: "arvioidaan myöhemmin",
      phases: {
        menstrual: {
          name: "Kuukautisvaihe",
          about:
            "Kuukautisvaihe alkaa vuodon ensimmäisenä päivänä ja kestää yleensä 3–7 päivää.\n\nJos munasolu ei ole hedelmöittynyt, estrogeeni ja progesteroni ovat matalalla, ja kohdun limakalvo poistuu emättimen kautta. Vuodon ensimmäinen päivä on uuden kierron 1. päivä.\n\nElimistö vapauttaa prostaglandiineja, jotka saavat kohdun supistelemaan ja voivat aiheuttaa kramppeja. Moni tuntee väsymystä, ja energia palaa usein vaiheen loppua kohti, kun estrogeeni alkaa nousta.",
          symptoms: [
            "krampit",
            "alaselkäkipu",
            "väsymys",
            "päänsärky",
            "turvotus",
            "mielialan vaihtelut",
          ],
        },
        follicular: {
          name: "Follikulaarivaihe",
          about:
            "Follikulaarivaihe alkaa kuukautisten ensimmäisenä päivänä ja kestää ovulaatioon asti, yleensä noin 10–16 päivää.\n\nAivolisäke erittää follikkelia stimuloivaa hormonia, joka saa munasarjoissa useita munarakkuloita kasvamaan. Yksi niistä nousee hallitsevaksi ja kypsyttää munasolun, muut surkastuvat.\n\nRakkuloiden kasvaessa estrogeeni nousee. Se rakentaa kohdun limakalvon uudelleen kuukautisten jälkeen ja tuo usein lisää energiaa, paremman mielialan ja heleämmän ihon.\n\nVaiheen lopussa estrogeeni on huipussaan, mikä laukaisee luteinisoivan hormonin piikin ja johtaa ovulaatioon.",
          symptoms: [
            "enemmän energiaa",
            "parempi mieliala",
            "heleämpi iho",
            "enemmän motivaatiota",
          ],
        },
        ovulation: {
          name: "Ovulaatiovaihe",
          about:
            "Ovulaatiossa kypsä munasolu irtoaa munasarjasta. Se tapahtuu yleensä kerran kierrossa, noin 14 päivää ennen seuraavia kuukautisia.\n\nMunasolu kulkee munanjohdinta pitkin ja voi hedelmöittyä noin 12–24 tunnin ajan. Siittiöt voivat elää jopa viisi päivää, joten myös ovulaatiota edeltävät päivät ovat hedelmällisiä.\n\nJotkut huomaavat kirkasta, venyvää kohdunkaulan limaa, lievää kipua toisella puolella alavatsaa, peruslämmön pientä nousua tai lisääntynyttä halua.",
          symptoms: [
            "venyvä valkovuoto",
            "toispuoleinen kipu",
            "lisääntynyt halu",
            "lievä lämmönnousu",
            "rintojen arkuus",
          ],
        },
        luteal: {
          name: "Luteaalivaihe",
          about:
            "Luteaalivaihe on kierron jälkimmäinen puolisko. Se alkaa ovulaation jälkeen ja kestää noin 14 päivää.\n\nTyhjästä rakkulasta tulee keltarauhanen, joka erittää progesteronia ja valmistaa kohtua mahdolliseen raskauteen. Ruumiinlämpö nousee hieman ja energia voi laskea.\n\nJos munasolu ei hedelmöity, keltarauhanen surkastuu, progesteroni ja estrogeeni laskevat jyrkästi ja kohdun limakalvo poistuu, jolloin seuraavat kuukautiset alkavat.\n\nMoni huomaa vaiheen viimeisinä päivinä turvotusta, rintojen arkuutta, mielialan muutoksia ja väsymystä.",
          symptoms: [
            "vatsan turvotus",
            "rintojen arkuus",
            "ärtyisyys",
            "mieliteot",
            "turvotus",
            "väsymys",
            "univaikeudet",
          ],
        },
      },
      noData:
        "Vaihe ja sen tiedot näkyvät, kun olet merkinnyt ensimmäiset kuukautiset.",
    },
    calendar: {
      save: "Tallenna",
      discard: "Hylkää",
      saving: "Tallennetaan",
      cantSave: "Tallennus ei onnistu",
      cantSaveSetting: "Asetuksen tallennus ei onnistu",
      cantMark: "Tätä päivää ei voi merkitä",
      futureDays:
        "Tulevia päiviä voi merkitä vain peräkkäin tästä päivästä alkaen.",
      logPeriodStart: "Merkitse kuukautisten alku",
      today: "Tänään",
      undo: "Kumoa",
      help: "Ohje",
      settings: "Asetukset",
      weekStartsOn: "Viikko alkaa",
      monday: "Maanantai",
      sunday: "Sunnuntai",
      saturday: "Lauantai",
      helpItems: {
        day: {
          title: "Merkitse tai poista päivä",
          text: "Napauta päivää. Kalenteri siirtyy muokkaustilaan ja päivä merkitään tai poistetaan. Keskeltä katkaistuista kuukautisista tulee kaksi jaksoa.",
        },
        many: {
          title: "Merkitse tai poista useita päiviä",
          text: "Paina päivää pitkään ja liu'uta sormea päivien yli. Jos ensimmäinen päivä oli tyhjä, ne merkitään, jos se oli merkitty, ne poistetaan.",
        },
        changes: {
          title: "Kumoa, tallenna tai hylkää",
          text: "Kumoa peruu viimeisimmän muutoksen. Tallenna säilyttää muutokset ja Hylkää poistaa ne.",
        },
        log: {
          title: "Merkitse kuukautisten alku",
          text: "Kun kuukautisia odotetaan, painike merkitsee ne tästä päivästä alkaen niin monelle päivälle kuin ennusteessa on.",
        },
        colors: {
          title: "Värit",
          text: "Täytetty ympyrä on merkitty kuukautispäivä ja tyhjä on ennustettu päivä. Sininen on ovulaatio. Muokkauksen aikana kaikki kuukautispäivät ovat tyhjiä.",
        },
      },
    },
  },
  slots: {
    app: {
      nothingHere: "Täällä ei ole vielä mitään",
      somethingWrong: "Jokin meni vikaan",
      couldNotLoad:
        "Tätä sovellusta ei voitu ladata. Se ei vaikuta muihin sovelluksiin.",
      copyDetails: "Kopioi tiedot",
      copied: "Kopioitu",
      copiedMessage: "Tiedot ovat leikepöydällä.",
    },
  },
};
