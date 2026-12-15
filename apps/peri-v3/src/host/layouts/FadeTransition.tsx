import { type ReactNode, useEffect, useState } from "react";

import { cn } from "@/utils/cn";

type FadeTransitionProps = {
  /** Another id fades the shown content out and the new one in */
  id: string;
  children: ReactNode;
};

/**
 * Fades its content in after it is painted, also when the app opens. When
 * `id` changes, the old content fades out, then the new content replaces it
 * and fades in
 */
export const FadeTransition = ({ id, children }: FadeTransitionProps) => {
  const [shown, setShown] = useState({ id, children });
  const [visible, setVisible] = useState(false);
  const leaving = id !== shown.id;

  // NOTE: While the old content fades out it keeps the children it had
  if (!leaving && children !== shown.children) {
    setShown({ id, children });
  }

  // NOTE: It starts hidden and shows after a paint, so the fade is not lost
  // when the first render of a heavy page blocks the thread
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const frame = requestAnimationFrame(() => {
      timeout = setTimeout(() => {
        setVisible(true);
      }, 0);
    });

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
    };
  }, [shown.id]);

  return (
    <div
      key={shown.id}
      className={cn(
        "transition-opacity duration-500 ease-in-out",
        visible && !leaving ? "opacity-100" : "opacity-0",
      )}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && leaving) {
          setShown({ id, children });
          setVisible(false);
        }
      }}
    >
      {shown.children}
    </div>
  );
};
