import { cva, type VariantProps } from "class-variance-authority";

type CapsuleListProps = Pick<React.ComponentProps<"div">, "children">;

export const CapsuleList = ({ children }: CapsuleListProps) => {
  return <div className="flex gap-1">{children}</div>;
};

const capsuleVariants = cva("flex-1 rounded-2xl md:rounded-3xl border", {
  variants: {
    size: {
      xs: "h-5 max-w-3 md:h-7 md:max-w-4",
      md: "h-11 max-w-6 md:h-14 md:max-w-7",
    },
    color: {
      follicular: "bg-follicular-bg border-follicular-primary",
      menstrual: "bg-menstrual-bg border-menstrual-primary",
      ovulation: "bg-ovulation-bg border-ovulation-primary",
      luteal: "bg-luteal-bg border-luteal-primary",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type CapsuleProps = VariantProps<typeof capsuleVariants> &
  React.ComponentProps<"div">;

export const Capsule = ({ size, color, ...props }: CapsuleProps) => {
  return <div {...props} className={capsuleVariants({ size, color })} />;
};
