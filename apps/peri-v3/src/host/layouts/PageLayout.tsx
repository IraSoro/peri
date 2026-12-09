import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

const pageLayoutContentVariants = cva("flex w-full flex-col items-center", {
  variants: {
    justify: {
      start: "",
      center: "my-auto",
    },
  },
  defaultVariants: {
    justify: "start",
  },
});

type PageLayout = VariantProps<typeof pageLayoutContentVariants> &
  Pick<ComponentProps<"div">, "children">;

export const PageLayout = ({ justify, children }: PageLayout) => {
  return (
    <div className="flex min-h-full w-full flex-col ps-6 pe-6 pt-10 pb-11 md:pt-14 md:pb-14">
      <div
        className={cn("gap-4 md:gap-6", pageLayoutContentVariants({ justify }))}
      >
        {children}
      </div>
    </div>
  );
};
