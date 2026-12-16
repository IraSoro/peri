import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import logoLockup from "@/assets/logo-lockup-transparent.webp";

const DURATION_MS = 1500;
/** The animation is made of this many parts, the browser fills in between */
const KEYFRAMES = 32;

/** The stripes it starts with, a smooth gradient over all the steps */
const FIRST_STRIPES = 32;
const GRADIENT_STEPS = [1, 2, 3, 4, 5, 6, 7, 8];
/** The gradient steps of the static logo, the stripes end with them */
const LOGO_STEPS = [3, 4, 5, 6];

// In pixels of the logo image, along the diagonal of its stripes
const LOGO_EDGES = [614, 834.6, 1055.2];
const LOGO_END = 1130;
const IMAGE_SIZE = 1024;

/** The same sizes as `Typography` 9 and `Logo` 4, the widest screen first */
const LAYOUTS = [
  { query: "(min-width: 640px)", font: 60, line: 60, logo: 304 },
  { query: "(min-width: 425px)", font: 48, line: 48, logo: 208 },
  { query: "all", font: 36, line: 40, logo: 176 },
];

const subscribeToScreen = (onChange: () => void) => {
  const lists = LAYOUTS.map(({ query }) => {
    return window.matchMedia(query);
  });
  lists.forEach((list) => {
    list.addEventListener("change", onChange);
  });
  return () => {
    lists.forEach((list) => {
      list.removeEventListener("change", onChange);
    });
  };
};

const getLayout = () => {
  return LAYOUTS.find(({ query }) => {
    return window.matchMedia(query).matches;
  })!;
};

const gradientStep = (step: number) => {
  return `var(--color-gradient-step-${step})`;
};

const mix = (from: string, to: string, part: number) => {
  return `color-mix(in srgb, ${from}, ${to} ${part * 100}%)`;
};

const ease = (x: number) => {
  return x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
};

/** The color at `position` (0 to 1) of the gradient through the steps */
const colorAt = (steps: number[], position: number) => {
  const scaled = position * (steps.length - 1);
  const lower = Math.min(Math.floor(scaled), steps.length - 2);
  return mix(
    gradientStep(steps[lower]),
    gradientStep(steps[lower + 1]),
    scaled - lower,
  );
};

/**
 * Where the stripe `i` begins and its color, when the animation is at `time`
 * (0 to 1). `edges` are the edges of the logo stripes
 */
const stripeAt = (i: number, time: number, edges: number[]) => {
  const part = ease(time);
  // NOTE: The count is not whole on purpose: the last stripe narrows away
  // instead of disappearing at once, so no step is seen
  const count = FIRST_STRIPES * (LOGO_STEPS.length / FIRST_STRIPES) ** part;
  const start = edges[0];
  const end = edges[edges.length - 1];
  // A stripe that is gone waits at the end
  const index = Math.min(i, count);

  const from = start + (index * (end - start)) / count;
  // Where this place is among the edges of the logo stripes
  const place = (index * LOGO_STEPS.length) / count;
  const group = Math.min(Math.floor(place), LOGO_STEPS.length - 1);
  const to = edges[group] + (edges[group + 1] - edges[group]) * (place - group);
  // The first stripe also covers everything before it
  const x = i === 0 ? -end : from + (to - from) * part;

  const position = Math.min(1, i / (count - 1));
  return {
    transform: `translateX(${x}px)`,
    fill: mix(
      colorAt(GRADIENT_STEPS, position),
      colorAt(LOGO_STEPS, position),
      part,
    ),
  };
};

type WelcomeLogoProps = {
  title: string;
  onDone: () => void;
};

/**
 * The title and the logo as one picture. A smooth gradient loses its steps
 * until it is the static logo. `onDone` is called when the animation ends.
 */
export const WelcomeLogo = ({ title, onDone }: WelcomeLogoProps) => {
  const maskId = useId();
  const stripes = useRef<SVGGElement>(null);
  const [startedAt] = useState(() => {
    return performance.now();
  });
  const { font, line, logo } = useSyncExternalStore(
    subscribeToScreen,
    getLayout,
  );

  // Wider than the logo, so a longer translation of the title fits
  const width = Math.round(logo * 1.6);
  const height = line + logo;
  const logoX = (width - logo) / 2;

  useLayoutEffect(() => {
    // The stripes are diagonal: positions are measured along the other diagonal
    const toDiagonal = (imagePixels: number) => {
      return (logo / IMAGE_SIZE) * imagePixels + (logoX + line) * Math.SQRT1_2;
    };
    // About the top left corner of the title
    const start = (width / 2 - font * 2.5 + font / 9) * Math.SQRT1_2;
    const edges = [start, ...LOGO_EDGES.map(toDiagonal), toDiagonal(LOGO_END)];

    const animations = Array.from(stripes.current!.children, (stripe, i) => {
      const keyframes = Array.from({ length: KEYFRAMES + 1 }, (_, frame) => {
        return stripeAt(i, frame / KEYFRAMES, edges);
      });
      const animation = stripe.animate(keyframes, {
        duration: DURATION_MS,
        fill: "both",
      });
      // Another screen size goes on from the same moment, not from the start
      animation.currentTime = performance.now() - startedAt;
      return animation;
    });
    animations[0].onfinish = onDone;

    return () => {
      animations.forEach((animation) => {
        animation.cancel();
      });
    };
  }, [font, line, logo, logoX, width, startedAt, onDone]);

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label={`${title} Peri`}
      className="max-w-full"
    >
      <mask
        id={maskId}
        maskUnits="userSpaceOnUse"
        width={width}
        height={height}
        style={{ maskType: "alpha" }}
      >
        <text
          x={width / 2}
          y={line * 0.8}
          textAnchor="middle"
          fontSize={font}
          fontWeight="bold"
        >
          {title}
        </text>
        <image
          href={logoLockup}
          x={logoX}
          y={line}
          width={logo}
          height={logo}
        />
      </mask>
      <g mask={`url(#${maskId})`}>
        <g ref={stripes} transform="rotate(45)">
          {Array.from({ length: FIRST_STRIPES }, (_, i) => {
            // Every stripe reaches far to the end, the next one covers it
            return (
              <rect key={i} y={-width} width={width * 3} height={width * 3} />
            );
          })}
        </g>
      </g>
    </svg>
  );
};
