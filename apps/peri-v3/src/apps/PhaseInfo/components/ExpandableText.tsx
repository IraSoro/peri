import { useMemo, useState } from "react";

import { useTranslation } from "@/translations/i18n";
import { Typography } from "@/ui/Typography";
import { useHeightTransition } from "@/ui/useHeightTransition";

type ExpandableTextProps = {
  text: string;
  maxLength: number;
};

export const ExpandableText = ({ text, maxLength }: ExpandableTextProps) => {
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);
  const { ref: wrapperRef, captureHeight } = useHeightTransition(isExpanded);

  const toggleExpanded = () => {
    captureHeight();
    setIsExpanded((prev) => {
      return !prev;
    });
  };

  const paragraphs = useMemo(() => {
    return text
      .split(/\n\s*\n/)
      .map((p) => {
        return p.trim();
      })
      .filter(Boolean);
  }, [text]);

  const { visible, isTruncated } = useMemo(() => {
    let used = 0;
    const result: string[] = [];

    for (let i = 0; i < paragraphs.length; i++) {
      const paragraph = paragraphs[i];
      const remaining = maxLength - used;

      if (paragraph.length <= remaining) {
        result.push(paragraph);
        used += paragraph.length;
        continue;
      }

      const sliced = paragraph.slice(0, remaining);
      const lastSpace = sliced.lastIndexOf(" ");
      const clean = lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced;
      result.push(`${clean}...`);
      return { visible: result, isTruncated: true };
    }

    return { visible: result, isTruncated: false };
  }, [paragraphs, maxLength]);

  const displayedParagraphs = isExpanded ? paragraphs : visible;

  return (
    <div ref={wrapperRef} className="overflow-hidden">
      <div className="text-base-secondary flex flex-col gap-1 md:gap-2">
        {displayedParagraphs.map((p, index) => {
          return (
            <Typography key={index} color="secondary" size={2}>
              {p}
            </Typography>
          );
        })}
        {!isExpanded && isTruncated && (
          <Typography
            size={2}
            color="action"
            onClick={toggleExpanded}
            className="inline-block self-start"
          >
            {t("apps.phaseInfo.showMore")}
          </Typography>
        )}
        {isExpanded && isTruncated && (
          <Typography
            size={2}
            color="action"
            onClick={toggleExpanded}
            className="inline-block self-start"
          >
            {t("apps.phaseInfo.showLess")}
          </Typography>
        )}
      </div>
    </div>
  );
};
