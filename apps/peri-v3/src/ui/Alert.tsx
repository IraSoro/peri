import { cva } from "class-variance-authority";
import { CircleCheck, CircleX, Info, TriangleAlert, X } from "lucide-react";

import { IconButton } from "./IconButton";
import { Typography } from "./Typography";

export type AlertType = "warning" | "error" | "info" | "success";

const alertVariants = cva(
  "bg-base-bg flex flex-col gap-1.5 rounded-lg border p-2.5 md:gap-2 md:p-3",
  {
    variants: {
      type: {
        warning: "border-warning-primary text-warning-primary",
        error: "border-error-primary text-error-primary",
        info: "border-info-primary text-info-primary",
        success: "border-success-primary text-success-primary",
      },
    },
  },
);

const icons = {
  warning: TriangleAlert,
  error: CircleX,
  info: Info,
  success: CircleCheck,
};

type AlertProps = {
  type: AlertType;
  title: string;
  message: string;
  onClose: () => void;
};

export const Alert = ({ type, title, message, onClose }: AlertProps) => {
  const Icon = icons[type];
  return (
    <div
      role={type === "error" || type === "warning" ? "alert" : "status"}
      className={alertVariants({ type })}
    >
      <div className="flex items-center gap-2">
        <Icon className="size-4 shrink-0 md:size-5" />
        <Typography size={2} weight="bold" className="flex-1 text-inherit">
          {title}
        </Typography>
        <IconButton
          aria-label="Close"
          size="sm"
          className="stroke-current"
          onClick={onClose}
        >
          <X />
        </IconButton>
      </div>
      <Typography size={1} className="text-inherit">
        {message}
      </Typography>
    </div>
  );
};
