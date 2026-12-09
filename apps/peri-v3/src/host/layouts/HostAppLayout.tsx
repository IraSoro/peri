import { useActivePageId } from "@/host/hooks";
import { LazyMount } from "@/ui/LazyMount";

import { AlertStack } from "./Alerts";
import { Content } from "./Content";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { PagerViewport } from "./PagerProvider";

export type PageItem = {
  id: string;
  content: React.ReactNode;
};

type HostAppLayoutProps = {
  pages: PageItem[];
};

export const HostAppLayout = ({ pages }: HostAppLayoutProps) => {
  const activePageId = useActivePageId();
  const activeIndex = pages.findIndex((page) => page.id === activePageId);

  return (
    <div className="flex h-dvh w-screen justify-center">
      <div className="relative flex h-full w-full flex-col lg:max-w-150">
        <Header />
        <Content>
          <PagerViewport className="h-full w-full touch-pan-y overflow-hidden">
            <div className="flex h-full w-full flex-col">
              {pages.map((page, index) => {
                const distance = Math.abs(index - activeIndex);
                return (
                  <div
                    key={page.id}
                    className="size-full shrink-0 scrollbar-none overflow-y-auto [content-visibility:auto]"
                  >
                    {distance <= 1 ? (
                      <LazyMount isActive={distance === 0}>
                        {page.content}
                      </LazyMount>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </PagerViewport>
        </Content>
        <Footer />
        <AlertStack />
      </div>
    </div>
  );
};
