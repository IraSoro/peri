import type { Texts } from "./types";

export const de: Texts = {
  common: { days_one: "{{count}} Tag", days_other: "{{count}} Tage" },
  settings: {
    title: "Einstellungen",
    language: "Sprache",
    data: "Deine Daten",
    export: "Exportieren",
    import: "Importieren",
    imported: "Deine Daten wurden importiert.",
    importFailed: "Import fehlgeschlagen",
    starUs: "Gib uns einen Stern",
    whatsNew: "Was ist neu?",
  },
  welcome: {
    title: "Willkommen bei",
    lastPeriod: "Markiere den Tag deiner\nletzten Periode:",
    usedBefore: "Peri schon genutzt?",
    import: "Importieren",
    initializing: "Initialisierung...",
    calculating: "Berechnungen laufen...",
    done: "Fertig",
  },
  footer: {
    swipeToReturn: "Zum Zurückkehren wischen",
    swipeToContinue: "Zum Fortsetzen wischen",
  },
  apps: {
    periodStatus: {
      phases: {
        menstrual: "Menstruation",
        follicular: "Follikelphase",
        ovulation: "Eisprung",
        luteal: "Lutealphase",
      },
      noData:
        "Countdown und Vorhersagen beginnen nach deiner ersten erfassten Periode.",
      delay: "Verzögerung",
      period: "Periode",
      periodIn: "Periode in",
      dayNumber_ordinal_one: "{{count}}. Tag",
      dayNumber_ordinal_two: "{{count}}. Tag",
      dayNumber_ordinal_few: "{{count}}. Tag",
      dayNumber_ordinal_other: "{{count}}. Tag",
      today: "Heute",
      tomorrow: "Morgen",
      noPrediction: "Keine Vorhersage",
      currentPhase: "Aktuelle Phase",
      currentPhaseInfo: "Der Teil des Zyklus, in dem du gerade bist.",
      pregnancyChance: "Schwangerschaftswahrscheinlichkeit",
      pregnancyChanceInfo:
        "Wie wahrscheinlich es ist, dass du jetzt schwanger wirst.",
      high: "Hoch",
      low: "Gering",
      about: "Info: {{label}}",
    },
    cycleInfo: {
      title: "Zyklus",
      startedOn: "Beginn am {{date}}",
      dayOfCycle: "Zyklustag",
      cycleLength: "Zykluslänge",
      periodLength: "Periodenlänge",
      statistics: "Statistik",
      cycleLasted_one: "Der Zyklus dauerte {{count}} Tag",
      cycleLasted_other: "Der Zyklus dauerte {{count}} Tage",
      daysOf: {
        menstrual_one: "{{count}} Tag Menstruation",
        menstrual_other: "{{count}} Tage Menstruation",
        follicular_one: "{{count}} Tag Follikelphase",
        follicular_other: "{{count}} Tage Follikelphase",
        ovulation_one: "{{count}} Tag Eisprung",
        ovulation_other: "{{count}} Tage Eisprung",
        luteal_one: "{{count}} Tag Lutealphase",
        luteal_other: "{{count}} Tage Lutealphase",
      },
      noData: "Dein Zyklus erscheint hier, sobald eine Periode erfasst ist.",
    },
    phaseInfo: {
      about: "Über die Phase",
      frequentSymptoms: "Häufige Symptome",
      showMore: "Mehr anzeigen",
      showLess: "Weniger anzeigen",
      delay: "{{days}} Verzögerung",
      daysLeft: "noch {{days}}",
      inDays: "Beginn in: {{days}}",
      endsAnyTime: "endet jeden Moment",
      anyTime: "jederzeit möglich",
      willBeEstimated: "wird noch berechnet",
      phases: {
        menstrual: {
          name: "Menstruationsphase",
          about:
            "Die Menstruationsphase beginnt am ersten Tag deiner Periode und dauert meist 3 bis 7 Tage.\n\nWurde die Eizelle nicht befruchtet, sind Östrogen und Progesteron niedrig, und die Gebärmutterschleimhaut wird über die Scheide ausgeschieden. Der erste Blutungstag ist Tag 1 eines neuen Zyklus.\n\nDer Körper setzt Prostaglandine frei, die die Gebärmutter zusammenziehen und Krämpfe verursachen können. Viele Menschen fühlen sich müde, und die Energie kehrt oft gegen Ende der Phase zurück, wenn das Östrogen zu steigen beginnt.",
          symptoms: [
            "Krämpfe",
            "Schmerzen im unteren Rücken",
            "Müdigkeit",
            "Kopfschmerzen",
            "Blähungen",
            "Stimmungsschwankungen",
          ],
        },
        follicular: {
          name: "Follikelphase",
          about:
            "Die Follikelphase beginnt am ersten Tag deiner Periode und dauert bis zum Eisprung, meist etwa 10 bis 16 Tage.\n\nDie Hirnanhangdrüse schüttet das follikelstimulierende Hormon aus, das mehrere Follikel in den Eierstöcken wachsen lässt. Einer von ihnen setzt sich durch und lässt eine Eizelle reifen, die anderen bilden sich zurück.\n\nMit dem Wachstum der Follikel steigt das Östrogen. Es baut die Gebärmutterschleimhaut nach der Periode wieder auf und bringt oft mehr Energie, bessere Laune und reinere Haut.\n\nGegen Ende der Phase erreicht das Östrogen seinen Höchstwert, was einen Anstieg des luteinisierenden Hormons auslöst und zum Eisprung führt.",
          symptoms: [
            "mehr Energie",
            "bessere Laune",
            "reinere Haut",
            "mehr Motivation",
          ],
        },
        ovulation: {
          name: "Eisprungphase",
          about:
            "Beim Eisprung wird eine reife Eizelle aus dem Eierstock freigesetzt. Er findet meist einmal pro Zyklus statt, etwa 14 Tage vor der nächsten Periode.\n\nDie Eizelle wandert durch den Eileiter und kann etwa 12 bis 24 Stunden lang befruchtet werden. Spermien können bis zu fünf Tage überleben, deshalb sind auch die Tage vor dem Eisprung fruchtbar.\n\nManche bemerken klaren, dehnbaren Zervixschleim, leichte Schmerzen auf einer Seite des Unterbauchs, einen leichten Anstieg der Basaltemperatur oder mehr Lust.",
          symptoms: [
            "dehnbarer Ausfluss",
            "einseitige Schmerzen",
            "mehr Lust",
            "leicht erhöhte Temperatur",
            "Brustspannen",
          ],
        },
        luteal: {
          name: "Lutealphase",
          about:
            "Die Lutealphase ist die zweite Hälfte des Zyklus. Sie beginnt nach dem Eisprung und dauert etwa 14 Tage.\n\nDer leere Follikel wird zum Gelbkörper und schüttet Progesteron aus, das die Gebärmutter auf eine mögliche Schwangerschaft vorbereitet. Die Körpertemperatur steigt leicht und die Energie kann nachlassen.\n\nWird die Eizelle nicht befruchtet, bildet sich der Gelbkörper zurück, Progesteron und Östrogen fallen stark ab und die Gebärmutterschleimhaut wird abgestoßen. Damit beginnt die nächste Periode.\n\nViele bemerken in den letzten Tagen dieser Phase Blähungen, Brustspannen, Stimmungsschwankungen und Müdigkeit.",
          symptoms: [
            "Blähungen",
            "Brustspannen",
            "Reizbarkeit",
            "Heißhunger",
            "Schwellungen",
            "Müdigkeit",
            "Schlafprobleme",
          ],
        },
      },
      noData:
        "Die Phase und ihre Details erscheinen nach deiner ersten erfassten Periode.",
    },
    calendar: {
      save: "Speichern",
      discard: "Verwerfen",
      saving: "Wird gespeichert",
      cantSave: "Speichern nicht möglich",
      cantSaveSetting: "Einstellung kann nicht gespeichert werden",
      cantMark: "Dieser Tag kann nicht markiert werden",
      futureDays:
        "Zukünftige Tage können nur fortlaufend ab heute markiert werden.",
      logPeriodStart: "Periodenbeginn erfassen",
      today: "Heute",
      undo: "Rückgängig",
      help: "Hilfe",
      settings: "Einstellungen",
      weekStartsOn: "Die Woche beginnt am",
      monday: "Montag",
      sunday: "Sonntag",
      saturday: "Samstag",
      helpItems: {
        day: {
          title: "Einen Tag markieren oder löschen",
          text: "Tippe auf einen Tag. Der Kalender wechselt in den Bearbeitungsmodus und der Tag wird markiert oder gelöscht. Eine in der Mitte unterbrochene Periode wird zu zwei Perioden.",
        },
        many: {
          title: "Mehrere Tage markieren oder löschen",
          text: "Halte einen Tag gedrückt und fahre mit dem Finger über die Tage. War der erste Tag leer, werden sie markiert, war er markiert, werden sie gelöscht.",
        },
        changes: {
          title: "Rückgängig, speichern oder verwerfen",
          text: "Rückgängig nimmt die letzte Änderung zurück. Speichern behält deine Änderungen, Verwerfen löscht sie.",
        },
        log: {
          title: "Periodenbeginn erfassen",
          text: "Wenn deine Periode erwartet wird, erfasst eine Schaltfläche sie ab heute für so viele Tage, wie die Vorhersage hat.",
        },
        colors: {
          title: "Farben",
          text: "Ein gefüllter Kreis ist ein erfasster Periodentag, ein leerer ein vorhergesagter Tag. Blau ist der Eisprung. Während der Bearbeitung sind alle Periodentage leer.",
        },
      },
    },
  },
  slots: {
    app: {
      nothingHere: "Noch nichts hier",
      somethingWrong: "Etwas ist schiefgelaufen",
      couldNotLoad:
        "Diese App konnte nicht geladen werden. Andere Apps sind nicht betroffen.",
      copyDetails: "Details kopieren",
      copied: "Kopiert",
      copiedMessage: "Die Details sind in deiner Zwischenablage.",
    },
  },
};
