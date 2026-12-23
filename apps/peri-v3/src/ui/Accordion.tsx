import { Accordion as AccordionPrimitive } from "@base-ui/react";
import { cva, type VariantProps } from "class-variance-authority";
import { ChevronDown } from "lucide-react";
import { createContext, useContext } from "react";

import { Button, type ButtonProps } from "@/ui/Button";
import { useHeightTransition } from "@/ui/useHeightTransition";
import { cn } from "@/utils/cn";

const accordionVariants = cva("flex flex-col", {
  variants: {
    variant: {
      outlined: "border-base-primary rounded-xl border p-3 md:p-4",
      plain: "",
    },
  },
  defaultVariants: {
    variant: "outlined",
  },
});

type Variant = NonNullable<VariantProps<typeof accordionVariants>["variant"]>;

const VariantContext = createContext<Variant>("outlined");

export type AccordionProps = VariantProps<typeof accordionVariants> &
  AccordionPrimitive.Root.Props;

export const Accordion = ({ variant, className, ...props }: AccordionProps) => {
  return (
    <VariantContext value={variant ?? "outlined"}>
      <AccordionPrimitive.Root
        {...props}
        className={cn(accordionVariants({ variant }), className)}
      />
    </VariantContext>
  );
};

export type AccordionItemProps = AccordionPrimitive.Item.Props;

export const AccordionItem = ({ ...props }: AccordionItemProps) => {
  return <AccordionPrimitive.Item {...props} />;
};

const accordionTriggerVariants = cva(
  "stroke-base-primary text-base-primary group flex w-full items-center text-sm md:text-lg",
  {
    variants: {
      variant: {
        outlined: "justify-between font-bold",
        plain: "justify-start gap-3 py-2",
      },
    },
  },
);

export type AccordionTriggerProps = AccordionPrimitive.Trigger.Props;

export const AccordionTrigger = ({
  className,
  children,
  ...props
}: AccordionTriggerProps) => {
  const variant = useContext(VariantContext);

  return (
    <AccordionPrimitive.Trigger
      {...props}
      className={cn(accordionTriggerVariants({ variant }), className)}
    >
      {children}
      <ChevronDown className="h-5 w-5 transition-transform duration-200 ease-out group-data-panel-open:rotate-180 md:h-6 md:w-6" />
    </AccordionPrimitive.Trigger>
  );
};

const accordionContentVariants = cva("flex", {
  variants: {
    variant: {
      outlined: "flex-wrap gap-2 pt-2 pb-2 md:pt-3 md:pb-3",
      plain: "flex-col ps-8",
    },
  },
});

export type AccordionContentProps = AccordionPrimitive.Panel.Props;

export const AccordionContent = ({
  className,
  children,
  keepMounted = true,
  ...props
}: AccordionContentProps) => {
  const variant = useContext(VariantContext);

  return (
    <AccordionPrimitive.Panel
      {...props}
      keepMounted={keepMounted}
      className="overflow-hidden"
      render={(panelProps, state) => (
        <AccordionContentBody panelProps={panelProps} open={state.open}>
          <div className={cn(accordionContentVariants({ variant }), className)}>
            {children}
          </div>
        </AccordionContentBody>
      )}
    />
  );
};

export type AccordionRowProps = ButtonProps;

export const AccordionRow = ({ className, ...props }: AccordionRowProps) => {
  return (
    <Button
      size="sm"
      {...props}
      className={cn("justify-start gap-3 px-0 active:opacity-100", className)}
    />
  );
};

type AccordionContentBodyProps = {
  panelProps: React.ComponentProps<"div">;
  open: boolean;
  children: React.ReactNode;
};

const AccordionContentBody = ({
  panelProps,
  open,
  children,
}: AccordionContentBodyProps) => {
  const { ref } = useHeightTransition(open, { collapsedHeight: 0 });

  return (
    <div {...panelProps} ref={ref}>
      {children}
    </div>
  );
};
