import type { Phase } from "@/sdk/predictions/types";

/** What the screen tells about each phase */
export const PHASES: Record<
  Phase,
  { name: string; about: string; symptoms: string[] }
> = {
  menstrual: {
    name: "Menstrual phase",
    about:
      "The menstrual phase starts on the first day of your period and usually lasts 3 to 7 days.\n\nIf the egg was not fertilized, estrogen and progesterone are low, so the uterine lining is shed through the vagina. The first day of bleeding is day 1 of a new cycle.\n\nThe body releases prostaglandins, which make the uterus contract and can cause cramps. Many people feel tired, and energy often returns towards the end of the phase as estrogen starts to rise.",
    symptoms: [
      "cramps",
      "lower back pain",
      "fatigue",
      "headache",
      "bloating",
      "mood swings",
    ],
  },
  follicular: {
    name: "Follicular phase",
    about:
      "The follicular phase starts on the first day of your period and lasts until ovulation, usually about 10 to 16 days.\n\nThe pituitary gland releases follicle-stimulating hormone, which makes several follicles in the ovaries grow. One of them becomes dominant and matures an egg, while the others fade away.\n\nAs the follicles grow, estrogen rises. It rebuilds the uterine lining after your period and often brings more energy, a better mood and clearer skin.\n\nTowards the end of the phase estrogen peaks, which triggers a surge of luteinizing hormone and leads to ovulation.",
    symptoms: [
      "more energy",
      "better mood",
      "clearer skin",
      "higher motivation",
    ],
  },
  ovulation: {
    name: "Ovulation phase",
    about:
      "Ovulation is the release of a mature egg from the ovary. It usually happens once per cycle, about 14 days before the next period.\n\nThe egg travels down the fallopian tube and can be fertilized for about 12 to 24 hours. Sperm can live for up to five days, so the days before ovulation are fertile too.\n\nSome people notice clear, stretchy cervical mucus, mild pain on one side of the lower abdomen, a slight rise in basal body temperature or increased desire.",
    symptoms: [
      "stretchy discharge",
      "one-sided pain",
      "higher desire",
      "slight temperature rise",
      "breast tenderness",
    ],
  },
  luteal: {
    name: "Luteal phase",
    about:
      "The luteal phase is the second half of the cycle, starting after ovulation and lasting about 14 days.\n\nThe empty follicle turns into the corpus luteum and releases progesterone, which prepares the uterus for a possible pregnancy. Body temperature rises slightly and energy may drop.\n\nIf the egg is not fertilized, the corpus luteum breaks down, progesterone and estrogen fall sharply and the uterine lining is shed, which starts the next period.\n\nMany people notice bloating, breast tenderness, mood changes and fatigue in the last days of this phase.",
    symptoms: [
      "bloating",
      "breast tenderness",
      "irritability",
      "food cravings",
      "puffiness",
      "fatigue",
      "trouble sleeping",
    ],
  },
};
