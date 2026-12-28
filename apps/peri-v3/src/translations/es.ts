import type { Texts } from "./types";

export const es: Texts = {
  common: { days_one: "{{count}} día", days_other: "{{count}} días" },
  settings: {
    title: "Ajustes",
    language: "Idioma",
    data: "Tus datos",
    export: "Exportar",
    import: "Importar",
    imported: "Tus datos se han importado.",
    importFailed: "Error al importar",
    starUs: "Danos una estrella",
    whatsNew: "¿Qué hay de nuevo?",
  },
  welcome: {
    title: "Te damos la bienvenida a",
    lastPeriod: "Marquemos el día de tu\núltima menstruación:",
    initializing: "Inicializando...",
    calculating: "Haciendo cálculos...",
    done: "Listo",
  },
  footer: {
    swipeToReturn: "Desliza para volver",
    swipeToContinue: "Desliza para continuar",
  },
  apps: {
    periodStatus: {
      phases: {
        menstrual: "Menstrual",
        follicular: "Folicular",
        ovulation: "Ovulación",
        luteal: "Lútea",
      },
      noData:
        "La cuenta atrás y las predicciones empiezan tras tu primera menstruación registrada.",
      delay: "Retraso",
      period: "Menstruación",
      periodIn: "Menstruación en",
      dayNumber_ordinal_one: "{{count}}º día",
      dayNumber_ordinal_two: "{{count}}º día",
      dayNumber_ordinal_few: "{{count}}º día",
      dayNumber_ordinal_other: "{{count}}º día",
      today: "Hoy",
      tomorrow: "Mañana",
      noPrediction: "Sin predicción",
      currentPhase: "Fase actual",
      currentPhaseInfo: "La parte del ciclo en la que estás ahora.",
      pregnancyChance: "Probabilidad de embarazo",
      pregnancyChanceInfo: "La probabilidad de que te quedes embarazada ahora.",
      high: "Alta",
      low: "Baja",
      about: "Información: {{label}}",
    },
    cycleInfo: {
      title: "Ciclo",
      startedOn: "Empezó el {{date}}",
      dayOfCycle: "Día del ciclo",
      cycleLength: "Duración del ciclo",
      periodLength: "Duración de la menstruación",
      statistics: "Estadísticas",
      cycleLasted_one: "El ciclo duró {{count}} día",
      cycleLasted_other: "El ciclo duró {{count}} días",
      daysOf: {
        menstrual_one: "{{count}} día de fase menstrual",
        menstrual_other: "{{count}} días de fase menstrual",
        follicular_one: "{{count}} día de fase folicular",
        follicular_other: "{{count}} días de fase folicular",
        ovulation_one: "{{count}} día de ovulación",
        ovulation_other: "{{count}} días de ovulación",
        luteal_one: "{{count}} día de fase lútea",
        luteal_other: "{{count}} días de fase lútea",
      },
      noData: "Tu ciclo aparecerá aquí cuando registres una menstruación.",
    },
    phaseInfo: {
      about: "Sobre la fase",
      frequentSymptoms: "Síntomas frecuentes",
      showMore: "Mostrar más",
      showLess: "Mostrar menos",
      delay: "{{days}} de retraso",
      daysLeft: "quedan {{days}}",
      inDays: "en {{days}}",
      endsAnyTime: "termina en cualquier momento",
      anyTime: "en cualquier momento",
      willBeEstimated: "se estimará más adelante",
      phases: {
        menstrual: {
          name: "Fase menstrual",
          about:
            "La fase menstrual empieza el primer día de la menstruación y suele durar de 3 a 7 días.\n\nSi el óvulo no ha sido fecundado, el estrógeno y la progesterona están bajos, así que el revestimiento del útero se expulsa por la vagina. El primer día de sangrado es el día 1 de un nuevo ciclo.\n\nEl cuerpo libera prostaglandinas, que hacen que el útero se contraiga y pueden causar cólicos. Muchas personas se sienten cansadas, y la energía suele volver hacia el final de la fase, cuando el estrógeno empieza a subir.",
          symptoms: [
            "cólicos",
            "dolor lumbar",
            "cansancio",
            "dolor de cabeza",
            "hinchazón abdominal",
            "cambios de humor",
          ],
        },
        follicular: {
          name: "Fase folicular",
          about:
            "La fase folicular empieza el primer día de la menstruación y dura hasta la ovulación, normalmente entre 10 y 16 días.\n\nLa hipófisis libera la hormona foliculoestimulante, que hace crecer varios folículos en los ovarios. Uno de ellos se vuelve dominante y madura un óvulo, mientras los demás desaparecen.\n\nA medida que crecen los folículos, sube el estrógeno. Este reconstruye el revestimiento del útero después de la menstruación y suele traer más energía, mejor ánimo y una piel más limpia.\n\nHacia el final de la fase, el estrógeno alcanza su máximo, lo que provoca un pico de hormona luteinizante y conduce a la ovulación.",
          symptoms: [
            "más energía",
            "mejor ánimo",
            "piel más limpia",
            "más motivación",
          ],
        },
        ovulation: {
          name: "Fase de ovulación",
          about:
            "La ovulación es la liberación de un óvulo maduro del ovario. Suele ocurrir una vez por ciclo, unos 14 días antes de la siguiente menstruación.\n\nEl óvulo baja por la trompa de Falopio y puede ser fecundado durante unas 12 a 24 horas. Los espermatozoides pueden vivir hasta cinco días, así que los días anteriores a la ovulación también son fértiles.\n\nAlgunas personas notan un flujo cervical transparente y elástico, un dolor leve en un lado del bajo vientre, una ligera subida de la temperatura basal o más deseo.",
          symptoms: [
            "flujo elástico",
            "dolor en un lado",
            "más deseo",
            "ligera subida de temperatura",
            "sensibilidad en los senos",
          ],
        },
        luteal: {
          name: "Fase lútea",
          about:
            "La fase lútea es la segunda mitad del ciclo, empieza después de la ovulación y dura unos 14 días.\n\nEl folículo vacío se convierte en el cuerpo lúteo y libera progesterona, que prepara el útero para un posible embarazo. La temperatura corporal sube un poco y la energía puede bajar.\n\nSi el óvulo no es fecundado, el cuerpo lúteo se deshace, la progesterona y el estrógeno caen de golpe y se expulsa el revestimiento del útero, con lo que empieza la siguiente menstruación.\n\nMuchas personas notan hinchazón, sensibilidad en los senos, cambios de humor y cansancio en los últimos días de esta fase.",
          symptoms: [
            "hinchazón abdominal",
            "sensibilidad en los senos",
            "irritabilidad",
            "antojos",
            "hinchazón",
            "cansancio",
            "problemas para dormir",
          ],
        },
      },
      noData:
        "La fase y sus detalles aparecen tras tu primera menstruación registrada.",
    },
    calendar: {
      save: "Guardar",
      discard: "Descartar",
      saving: "Guardando",
      cantSave: "No se puede guardar",
      cantSaveSetting: "No se puede guardar el ajuste",
      cantMark: "No se puede marcar este día",
      futureDays: "Los días futuros solo se pueden marcar seguidos desde hoy.",
      logPeriodStart: "Registrar inicio de menstruación",
      today: "Hoy",
      undo: "Deshacer",
      help: "Ayuda",
      settings: "Ajustes",
      weekStartsOn: "La semana empieza el",
      monday: "Lunes",
      sunday: "Domingo",
      saturday: "Sábado",
      helpItems: {
        day: {
          title: "Marcar o borrar un día",
          text: "Toca un día. El calendario pasa al modo de edición y el día se marca o se borra. Una menstruación cortada por la mitad se convierte en dos.",
        },
        many: {
          title: "Marcar o borrar varios días",
          text: "Mantén pulsado un día y mueve el dedo por los días. Si el primer día estaba vacío se marcan, si estaba marcado se borran.",
        },
        changes: {
          title: "Deshacer, guardar o descartar",
          text: "Deshacer anula el último cambio. Guardar conserva tus cambios y Descartar los elimina.",
        },
        log: {
          title: "Registrar inicio de menstruación",
          text: "Cuando se espera tu menstruación, un botón la registra desde hoy con tantos días como tenga la predicción.",
        },
        colors: {
          title: "Colores",
          text: "Un círculo relleno es un día de menstruación registrado y uno vacío es un día previsto. El azul es la ovulación. Mientras editas, todos los días de menstruación aparecen vacíos.",
        },
      },
    },
  },
  slots: {
    app: {
      nothingHere: "Todavía no hay nada",
      somethingWrong: "Algo ha salido mal",
      couldNotLoad:
        "No se ha podido cargar esta aplicación. Las demás no se ven afectadas.",
      copyDetails: "Copiar detalles",
      copied: "Copiado",
      copiedMessage: "Los detalles están en tu portapapeles.",
    },
  },
};
