import type { Texts } from "./types";

export const pt: Texts = {
  common: { days_one: "{{count}} dia", days_other: "{{count}} dias" },
  settings: {
    title: "Configurações",
    language: "Língua",
    data: "Seus dados",
    export: "Exportar",
    import: "Importar",
    imported: "Seus dados foram importados.",
    importFailed: "Falha na importação",
    starUs: "Dê uma estrela",
    whatsNew: "O que há de novo?",
  },
  welcome: {
    title: "Bem-vinda ao",
    lastPeriod: "Vamos marcar o dia da sua\núltima menstruação:",
    usedBefore: "Já usava o Peri?",
    import: "Importar",
    initializing: "Inicializando...",
    calculating: "Fazendo cálculos...",
    done: "Pronto",
  },
  footer: {
    swipeToReturn: "Deslize para voltar",
    swipeToContinue: "Deslize para continuar",
  },
  apps: {
    periodStatus: {
      phases: {
        menstrual: "Menstrual",
        follicular: "Folicular",
        ovulation: "Ovulação",
        luteal: "Lútea",
      },
      noData:
        "A contagem e as previsões começam após a primeira menstruação registrada.",
      delay: "Atraso",
      period: "Menstruação",
      periodIn: "Menstruação em",
      dayNumber_ordinal_one: "{{count}}º dia",
      dayNumber_ordinal_two: "{{count}}º dia",
      dayNumber_ordinal_few: "{{count}}º dia",
      dayNumber_ordinal_other: "{{count}}º dia",
      today: "Hoje",
      tomorrow: "Amanhã",
      noPrediction: "Sem previsão",
      currentPhase: "Fase atual",
      currentPhaseInfo: "A parte do ciclo em que você está agora.",
      pregnancyChance: "Chance de gravidez",
      pregnancyChanceInfo: "A probabilidade de você engravidar agora.",
      high: "Alta",
      low: "Baixa",
      about: "Sobre: {{label}}",
    },
    cycleInfo: {
      title: "Ciclo",
      startedOn: "Começou em {{date}}",
      dayOfCycle: "Dia do ciclo",
      cycleLength: "Duração do ciclo",
      periodLength: "Duração da menstruação",
      statistics: "Estatísticas",
      cycleLasted_one: "O ciclo durou {{count}} dia",
      cycleLasted_other: "O ciclo durou {{count}} dias",
      daysOf: {
        menstrual_one: "{{count}} dia de fase menstrual",
        menstrual_other: "{{count}} dias de fase menstrual",
        follicular_one: "{{count}} dia de fase folicular",
        follicular_other: "{{count}} dias de fase folicular",
        ovulation_one: "{{count}} dia de ovulação",
        ovulation_other: "{{count}} dias de ovulação",
        luteal_one: "{{count}} dia de fase lútea",
        luteal_other: "{{count}} dias de fase lútea",
      },
      noData: "Seu ciclo aparece aqui quando uma menstruação for registrada.",
    },
    phaseInfo: {
      about: "Sobre a fase",
      frequentSymptoms: "Sintomas frequentes",
      showMore: "Mostrar mais",
      showLess: "Mostrar menos",
      delay: "{{days}} de atraso",
      daysLeft: "restam {{days}}",
      inDays: "em {{days}}",
      endsAnyTime: "termina a qualquer momento",
      anyTime: "a qualquer momento",
      willBeEstimated: "será estimado depois",
      phases: {
        menstrual: {
          name: "Fase menstrual",
          about:
            "A fase menstrual começa no primeiro dia da menstruação e costuma durar de 3 a 7 dias.\n\nSe o óvulo não foi fecundado, o estrogênio e a progesterona ficam baixos, e o revestimento do útero é eliminado pela vagina. O primeiro dia de sangramento é o dia 1 de um novo ciclo.\n\nO corpo libera prostaglandinas, que fazem o útero se contrair e podem causar cólicas. Muitas pessoas se sentem cansadas, e a energia costuma voltar perto do fim da fase, quando o estrogênio começa a subir.",
          symptoms: [
            "cólicas",
            "dor lombar",
            "cansaço",
            "dor de cabeça",
            "inchaço abdominal",
            "mudanças de humor",
          ],
        },
        follicular: {
          name: "Fase folicular",
          about:
            "A fase folicular começa no primeiro dia da menstruação e vai até a ovulação, geralmente cerca de 10 a 16 dias.\n\nA hipófise libera o hormônio folículo-estimulante, que faz vários folículos crescerem nos ovários. Um deles se torna dominante e amadurece um óvulo, enquanto os outros desaparecem.\n\nÀ medida que os folículos crescem, o estrogênio sobe. Ele reconstrói o revestimento do útero depois da menstruação e costuma trazer mais energia, melhor humor e pele mais limpa.\n\nPerto do fim da fase, o estrogênio atinge o pico, o que provoca um surto de hormônio luteinizante e leva à ovulação.",
          symptoms: [
            "mais energia",
            "melhor humor",
            "pele mais limpa",
            "mais motivação",
          ],
        },
        ovulation: {
          name: "Fase da ovulação",
          about:
            "A ovulação é a liberação de um óvulo maduro pelo ovário. Geralmente acontece uma vez por ciclo, cerca de 14 dias antes da próxima menstruação.\n\nO óvulo percorre a tuba uterina e pode ser fecundado por cerca de 12 a 24 horas. Os espermatozoides podem viver até cinco dias, então os dias antes da ovulação também são férteis.\n\nAlgumas pessoas notam muco cervical transparente e elástico, dor leve em um lado da parte baixa do abdômen, um pequeno aumento da temperatura basal ou mais desejo.",
          symptoms: [
            "corrimento elástico",
            "dor em um lado",
            "mais desejo",
            "leve aumento de temperatura",
            "sensibilidade mamária",
          ],
        },
        luteal: {
          name: "Fase lútea",
          about:
            "A fase lútea é a segunda metade do ciclo, começa depois da ovulação e dura cerca de 14 dias.\n\nO folículo vazio se transforma no corpo lúteo e libera progesterona, que prepara o útero para uma possível gravidez. A temperatura do corpo sobe um pouco e a energia pode diminuir.\n\nSe o óvulo não for fecundado, o corpo lúteo se desfaz, a progesterona e o estrogênio caem bruscamente e o revestimento do útero é eliminado, dando início à próxima menstruação.\n\nMuitas pessoas notam inchaço, sensibilidade mamária, mudanças de humor e cansaço nos últimos dias desta fase.",
          symptoms: [
            "inchaço abdominal",
            "sensibilidade mamária",
            "irritabilidade",
            "desejos por comida",
            "inchaço",
            "cansaço",
            "dificuldade para dormir",
          ],
        },
      },
      noData:
        "A fase e seus detalhes aparecem após a primeira menstruação registrada.",
    },
    calendar: {
      save: "Salvar",
      discard: "Descartar",
      saving: "Salvando",
      cantSave: "Não foi possível salvar",
      cantSaveSetting: "Não foi possível salvar a configuração",
      cantMark: "Não é possível marcar este dia",
      futureDays:
        "Dias futuros só podem ser marcados em sequência a partir de hoje.",
      logPeriodStart: "Registrar início da menstruação",
      today: "Hoje",
      undo: "Desfazer",
      help: "Ajuda",
      settings: "Configurações",
      weekStartsOn: "A semana começa no",
      monday: "Segunda-feira",
      sunday: "Domingo",
      saturday: "Sábado",
      helpItems: {
        day: {
          title: "Marcar ou limpar um dia",
          text: "Toque em um dia. O calendário entra no modo de edição e o dia é marcado ou limpo. Uma menstruação cortada ao meio vira duas.",
        },
        many: {
          title: "Marcar ou limpar vários dias",
          text: "Mantenha um dia pressionado e mova o dedo sobre os dias. Se o primeiro dia estava vazio, eles são marcados; se estava marcado, são limpos.",
        },
        changes: {
          title: "Desfazer, salvar ou descartar",
          text: "Desfazer volta a última mudança. Salvar mantém suas mudanças e Descartar as elimina.",
        },
        log: {
          title: "Registrar início da menstruação",
          text: "Quando a menstruação é esperada, um botão a registra a partir de hoje por tantos dias quanto a previsão tiver.",
        },
        colors: {
          title: "Cores",
          text: "Um círculo cheio é um dia de menstruação registrado, um vazio é um dia previsto. Azul é a ovulação. Durante a edição, todos os dias de menstruação ficam vazios.",
        },
      },
    },
  },
  slots: {
    app: {
      nothingHere: "Ainda não há nada aqui",
      somethingWrong: "Algo deu errado",
      couldNotLoad:
        "Não foi possível carregar este aplicativo. Os outros não foram afetados.",
      copyDetails: "Copiar detalhes",
      copied: "Copiado",
      copiedMessage: "Os detalhes estão na sua área de transferência.",
    },
  },
};
