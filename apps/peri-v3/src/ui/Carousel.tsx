import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { cn } from "@/utils/cn";

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];

type CarouselProps = {
  orientation?: "horizontal" | "vertical";
  opts?: CarouselOptions;
} & React.ComponentProps<"div">;

type CarouselContextProps = {
  emblaRef: ReturnType<typeof useEmblaCarousel>[0];
  emblaApi: ReturnType<typeof useEmblaCarousel>[1];
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
} & CarouselProps;

export class OutsideCarouselError extends Error {
  constructor() {
    super("useCarousel must be used within a <Carousel />");
  }
}

const CarouselContext = createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = useContext(CarouselContext);

  if (!context) {
    throw new OutsideCarouselError();
  }

  return context;
}

export const Carousel = ({
  orientation = "horizontal",
  opts,
  children,
  ...props
}: CarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    ...opts,
    axis: orientation === "horizontal" ? "x" : "y",
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback((api: CarouselApi) => {
    if (!api) {
      return;
    }
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    onSelect(emblaApi);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);

    return () => {
      emblaApi.off("reInit", onSelect);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <CarouselContext
      value={{
        children,
        emblaApi,
        emblaRef,
        orientation:
          orientation || (opts?.axis === "x" ? "horizontal" : "vertical"),
        opts,
        scrollNext,
        scrollPrev,
        canScrollNext,
        canScrollPrev,
      }}
    >
      <div {...props} className="relative">
        {children}
      </div>
      <CarouselControls />
    </CarouselContext>
  );
};

const CAROUSEL_HEIGHT_DURATION = 200;

export type CarouselContentProps = React.ComponentProps<"div">;

export const CarouselContent = ({ ...props }: CarouselContentProps) => {
  const { emblaApi, emblaRef, orientation } = useCarousel();

  // Every slide is a normal sibling in the same flex row, so without this
  // the row (and anything below the carousel) sizes to the tallest slide
  // at all times, not just the active one - sync the row's own height to
  // match whichever slide is currently active instead.
  useEffect(() => {
    if (!emblaApi || orientation !== "horizontal") {
      return;
    }

    const containerEl = emblaApi.containerNode();
    let resizeObserver: ResizeObserver | null = null;

    const applyHeight = (height: number) => {
      containerEl.style.transition = `height ${CAROUSEL_HEIGHT_DURATION}ms ease-out`;
      containerEl.style.height = `${height}px`;
    };

    const syncHeight = () => {
      const activeSlide = emblaApi.slideNodes()[emblaApi.selectedScrollSnap()];
      if (!activeSlide) {
        return;
      }

      // getBoundingClientRect gives a sub-pixel-accurate height - offsetHeight
      // rounds to a whole pixel, which can round down and clip the last
      // fraction of a pixel (e.g. a border) under overflow-hidden.
      applyHeight(activeSlide.getBoundingClientRect().height);

      resizeObserver?.disconnect();
      resizeObserver = new ResizeObserver(() => {
        applyHeight(activeSlide.getBoundingClientRect().height);
      });
      resizeObserver.observe(activeSlide);
    };

    syncHeight();
    emblaApi.on("select", syncHeight);
    emblaApi.on("reInit", syncHeight);

    return () => {
      emblaApi.off("select", syncHeight);
      emblaApi.off("reInit", syncHeight);
      resizeObserver?.disconnect();
    };
  }, [emblaApi, orientation]);

  return (
    <div
      ref={emblaRef}
      className={cn("overflow-hidden", orientation === "vertical" && "h-full")}
    >
      <div
        {...props}
        className={cn(
          "flex",
          // NOTE: Touch-action is set to the axis orthogonal to the carousel's own
          // drag axis, so embla's JS handles dragging along its axis while the
          // browser still natively pans/scrolls along the other one.
          orientation === "horizontal"
            ? "-ms-1 touch-pan-y flex-row items-start"
            : "-mt-1 h-full touch-pan-x flex-col",
        )}
      />
    </div>
  );
};

export type CarouselItemProps = React.ComponentProps<"div">;

export const CarouselItem = ({ className, ...props }: CarouselItemProps) => {
  const { orientation } = useCarousel();

  return (
    <div
      {...props}
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "ps-1" : "pt-1",
        className,
      )}
    />
  );
};

const CarouselControls = () => {
  const { emblaApi } = useCarousel();

  const [numOfSlides, setNumOfSlides] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const onInit = () => {
      setNumOfSlides(emblaApi.scrollSnapList().length);
    };

    const onSelect = () => {
      setActiveSlide(emblaApi.selectedScrollSnap());
    };

    onInit();
    onSelect();

    emblaApi.on("reInit", onInit);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);

    return () => {
      emblaApi.off("reInit", onInit);
      emblaApi.off("reInit", onSelect);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  if (numOfSlides <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-center gap-1">
      {Array.from({ length: numOfSlides }).map((_, index) => (
        <div
          key={index}
          className={cn(
            "size-2.5 rounded-full md:size-3.5",
            activeSlide === index
              ? "bg-base-primary"
              : "stroke-base-primary border",
          )}
        />
      ))}
    </div>
  );
};
