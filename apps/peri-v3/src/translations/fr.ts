import type { Texts } from "./types";

export const fr: Texts = {
  common: { days_one: "{{count}} jour", days_other: "{{count}} jours" },
  settings: {
    title: "Réglages",
    language: "Langue",
    data: "Vos données",
    export: "Exporter",
    import: "Importer",
    imported: "Vos données ont été importées.",
    importFailed: "Échec de l'importation",
    starUs: "Donnez-nous une étoile",
    whatsNew: "Quoi de neuf ?",
  },
  welcome: {
    title: "Bienvenue sur",
    lastPeriod: "Marquons le jour de vos\ndernières règles :",
    usedBefore: "Vous utilisiez déjà Peri ?",
    import: "Importer",
    initializing: "Initialisation...",
    calculating: "Calculs en cours...",
    done: "Terminé",
  },
  footer: {
    swipeToReturn: "Balayez pour revenir",
    swipeToContinue: "Balayez pour continuer",
  },
  apps: {
    periodStatus: {
      phases: {
        menstrual: "Menstruelle",
        follicular: "Folliculaire",
        ovulation: "Ovulation",
        luteal: "Lutéale",
      },
      noData:
        "Le décompte et les prévisions commencent après vos premières règles enregistrées.",
      delay: "Retard",
      period: "Règles",
      periodIn: "Règles dans",
      dayNumber_ordinal_one: "{{count}}er jour",
      dayNumber_ordinal_two: "{{count}}e jour",
      dayNumber_ordinal_few: "{{count}}e jour",
      dayNumber_ordinal_other: "{{count}}e jour",
      today: "Aujourd'hui",
      tomorrow: "Demain",
      noPrediction: "Aucune prévision",
      currentPhase: "Phase actuelle",
      currentPhaseInfo: "La partie du cycle où vous êtes en ce moment.",
      pregnancyChance: "Probabilité de grossesse",
      pregnancyChanceInfo:
        "La probabilité que vous tombiez enceinte en ce moment.",
      high: "Élevée",
      low: "Faible",
      about: "À propos : {{label}}",
    },
    cycleInfo: {
      title: "Cycle",
      startedOn: "Commencé le {{date}}",
      dayOfCycle: "Jour du cycle",
      cycleLength: "Durée du cycle",
      periodLength: "Durée des règles",
      statistics: "Statistiques",
      cycleLasted_one: "Le cycle a duré {{count}} jour",
      cycleLasted_other: "Le cycle a duré {{count}} jours",
      daysOf: {
        menstrual_one: "{{count}} jour de phase menstruelle",
        menstrual_other: "{{count}} jours de phase menstruelle",
        follicular_one: "{{count}} jour de phase folliculaire",
        follicular_other: "{{count}} jours de phase folliculaire",
        ovulation_one: "{{count}} jour d'ovulation",
        ovulation_other: "{{count}} jours d'ovulation",
        luteal_one: "{{count}} jour de phase lutéale",
        luteal_other: "{{count}} jours de phase lutéale",
      },
      noData: "Votre cycle apparaît ici dès que des règles sont enregistrées.",
    },
    phaseInfo: {
      about: "À propos de la phase",
      frequentSymptoms: "Symptômes fréquents",
      showMore: "Voir plus",
      showLess: "Voir moins",
      delay: "{{days}} de retard",
      daysLeft: "encore {{days}}",
      inDays: "dans {{days}}",
      endsAnyTime: "se termine d'un moment à l'autre",
      anyTime: "d'un moment à l'autre",
      willBeEstimated: "sera estimé plus tard",
      phases: {
        menstrual: {
          name: "Phase menstruelle",
          about:
            "La phase menstruelle commence le premier jour des règles et dure généralement de 3 à 7 jours.\n\nSi l'ovule n'a pas été fécondé, les taux d'œstrogènes et de progestérone sont bas, et la muqueuse de l'utérus est évacuée par le vagin. Le premier jour des saignements est le jour 1 d'un nouveau cycle.\n\nLe corps libère des prostaglandines, qui font se contracter l'utérus et peuvent provoquer des crampes. Beaucoup de personnes se sentent fatiguées, et l'énergie revient souvent vers la fin de la phase, quand les œstrogènes commencent à remonter.",
          symptoms: [
            "crampes",
            "douleurs dans le bas du dos",
            "fatigue",
            "maux de tête",
            "ballonnements",
            "sautes d'humeur",
          ],
        },
        follicular: {
          name: "Phase folliculaire",
          about:
            "La phase folliculaire commence le premier jour des règles et dure jusqu'à l'ovulation, généralement environ 10 à 16 jours.\n\nL'hypophyse libère l'hormone folliculo-stimulante, qui fait grandir plusieurs follicules dans les ovaires. L'un d'eux devient dominant et fait mûrir un ovule, tandis que les autres disparaissent.\n\nÀ mesure que les follicules grandissent, les œstrogènes augmentent. Ils reconstruisent la muqueuse de l'utérus après les règles et apportent souvent plus d'énergie, une meilleure humeur et une peau plus nette.\n\nVers la fin de la phase, les œstrogènes atteignent leur pic, ce qui déclenche une poussée d'hormone lutéinisante et conduit à l'ovulation.",
          symptoms: [
            "plus d'énergie",
            "meilleure humeur",
            "peau plus nette",
            "plus de motivation",
          ],
        },
        ovulation: {
          name: "Phase d'ovulation",
          about:
            "L'ovulation est la libération d'un ovule mûr par l'ovaire. Elle a généralement lieu une fois par cycle, environ 14 jours avant les règles suivantes.\n\nL'ovule descend dans la trompe de Fallope et peut être fécondé pendant environ 12 à 24 heures. Les spermatozoïdes peuvent vivre jusqu'à cinq jours, les jours précédant l'ovulation sont donc aussi fertiles.\n\nCertaines personnes remarquent une glaire cervicale claire et élastique, une légère douleur d'un côté du bas-ventre, une petite hausse de la température basale ou un désir accru.",
          symptoms: [
            "pertes élastiques",
            "douleur d'un côté",
            "désir accru",
            "légère hausse de température",
            "sensibilité des seins",
          ],
        },
        luteal: {
          name: "Phase lutéale",
          about:
            "La phase lutéale est la seconde moitié du cycle, elle commence après l'ovulation et dure environ 14 jours.\n\nLe follicule vide devient le corps jaune et libère de la progestérone, qui prépare l'utérus à une éventuelle grossesse. La température du corps monte légèrement et l'énergie peut baisser.\n\nSi l'ovule n'est pas fécondé, le corps jaune se dégrade, la progestérone et les œstrogènes chutent brusquement et la muqueuse de l'utérus est évacuée, ce qui déclenche les règles suivantes.\n\nBeaucoup de personnes remarquent des ballonnements, une sensibilité des seins, des changements d'humeur et de la fatigue les derniers jours de cette phase.",
          symptoms: [
            "ballonnements",
            "sensibilité des seins",
            "irritabilité",
            "fringales",
            "gonflement",
            "fatigue",
            "troubles du sommeil",
          ],
        },
      },
      noData:
        "La phase et ses détails apparaissent après vos premières règles enregistrées.",
    },
    calendar: {
      save: "Enregistrer",
      discard: "Abandonner",
      saving: "Enregistrement",
      cantSave: "Impossible d'enregistrer",
      cantSaveSetting: "Impossible d'enregistrer le réglage",
      cantMark: "Impossible de marquer ce jour",
      futureDays:
        "Les jours à venir ne peuvent être marqués qu'à la suite à partir d'aujourd'hui.",
      logPeriodStart: "Noter le début des règles",
      today: "Aujourd'hui",
      undo: "Annuler",
      help: "Aide",
      settings: "Réglages",
      weekStartsOn: "La semaine commence le",
      monday: "Lundi",
      sunday: "Dimanche",
      saturday: "Samedi",
      helpItems: {
        day: {
          title: "Marquer ou effacer un jour",
          text: "Touchez un jour. Le calendrier passe en mode édition et le jour est marqué ou effacé. Des règles coupées au milieu deviennent deux périodes.",
        },
        many: {
          title: "Marquer ou effacer plusieurs jours",
          text: "Maintenez un jour appuyé, puis glissez le doigt sur les jours. Si le premier jour était vide, ils sont marqués, s'il était marqué, ils sont effacés.",
        },
        changes: {
          title: "Annuler, enregistrer ou abandonner",
          text: "Annuler revient sur le dernier changement. Enregistrer garde vos changements et Abandonner les supprime.",
        },
        log: {
          title: "Noter le début des règles",
          text: "Quand vos règles sont attendues, un bouton les note à partir d'aujourd'hui pour autant de jours que la prévision.",
        },
        colors: {
          title: "Couleurs",
          text: "Un cercle plein est un jour de règles noté, un cercle vide un jour prévu. Le bleu indique l'ovulation. Pendant l'édition, tous les jours de règles sont vides.",
        },
      },
    },
  },
  slots: {
    app: {
      nothingHere: "Rien ici pour l'instant",
      somethingWrong: "Un problème est survenu",
      couldNotLoad:
        "Impossible de charger cette application. Les autres ne sont pas touchées.",
      copyDetails: "Copier les détails",
      copied: "Copié",
      copiedMessage: "Les détails sont dans votre presse-papiers.",
    },
  },
};
