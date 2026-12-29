// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { StrictMode, useEffect } from "react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { DuplicatePagerViewportError } from "@/host/shell/errors";
import { FooterProvider, useFooterContext } from "@/host/shell/Footer";
import { PagerProvider, PagerViewport } from "@/host/shell/Pager";

import { useLoader } from "./hooks";

// jsdom has none of these, embla needs them to start
beforeAll(() => {
  class Observer {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", Observer);
  vi.stubGlobal("IntersectionObserver", Observer);
  vi.stubGlobal("matchMedia", () => {
    return { matches: false, addEventListener() {}, removeEventListener() {} };
  });
});

afterEach(() => {
  cleanup();
});

describe("useLoader", () => {
  const Observer = () => {
    return <p data-testid="out">{String(useFooterContext().loaderMessage)}</p>;
  };
  const Loader = ({ show, message }: { show: boolean; message: string }) => {
    const loader = useLoader();
    useEffect(() => {
      if (show) {
        void loader.show(message);
      }
    }, [show, message, loader]);
    return null;
  };
  const tree = (loaders: React.ReactNode) => {
    return (
      <FooterProvider>
        <Observer />
        {loaders}
      </FooterProvider>
    );
  };

  it("hides the loader when the component unmounts", () => {
    const view = render(tree(<Loader show message="Saving" />));

    view.rerender(tree(null));

    expect(view.getByTestId("out").textContent).toBe("null");
  });

  it("shows the last loader and falls back to the previous one", () => {
    const view = render(
      tree(
        <>
          <Loader show message="first" />
          <Loader show message="second" />
        </>,
      ),
    );
    expect(view.getByTestId("out").textContent).toBe("second");

    view.rerender(tree(<Loader show message="first" />));
    expect(view.getByTestId("out").textContent).toBe("first");
  });
});

describe("PagerViewport", () => {
  const provider = (children: React.ReactNode) => {
    return <PagerProvider pageIds={["a"]}>{children}</PagerProvider>;
  };

  it("throws when a second viewport mounts", () => {
    const quiet = console.error;
    console.error = () => {};
    try {
      expect(() => {
        render(
          provider(
            <>
              <PagerViewport>
                <div>one</div>
              </PagerViewport>
              <PagerViewport>
                <div>two</div>
              </PagerViewport>
            </>,
          ),
        );
      }).toThrow(DuplicatePagerViewportError);
    } finally {
      console.error = quiet;
    }
  });

  it("allows one viewport under StrictMode", () => {
    const view = render(
      <StrictMode>
        {provider(
          <PagerViewport>
            <div>one</div>
          </PagerViewport>,
        )}
      </StrictMode>,
    );

    expect(view.container.textContent).toBe("one");
  });
});
