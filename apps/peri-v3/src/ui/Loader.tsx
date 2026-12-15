import loaderAnimation from "@/assets/loader.webp";

import { Typography } from "./Typography";

export type LoaderProps = {
  message?: string;
};

export const Loader = ({ message }: LoaderProps) => {
  return (
    <div className="flex items-center gap-1">
      <img
        src={loaderAnimation}
        alt=""
        className="size-5 md:size-6.5"
        draggable={false}
      />
      {message && (
        <Typography size={2} color="secondary" className="animate-pulse">
          {message}
        </Typography>
      )}
    </div>
  );
};
