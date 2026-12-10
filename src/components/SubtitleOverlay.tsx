import { memo } from "react";
import type { SubCue, SubStyle } from "../types";
import { activeCueText, useMediaTime } from "../utils";
import { cn } from "../utils/cn";

interface Props {
  video: HTMLVideoElement | null;
  cues: SubCue[];
  style: SubStyle;
}

export const SubtitleOverlay = memo(function SubtitleOverlay({ video, cues, style }: Props) {
  const t = useMediaTime(video, 0.1);
  if (!style.enabled || !cues.length) return null;
  const text = activeCueText(cues, t - style.delay);
  if (!text) return null;
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[5%] z-10 flex justify-center px-6">
      <div
        className={cn(
          "subtitle-text max-w-[88%] text-center font-semibold leading-snug",
          style.bg && "rounded-md bg-black/70 px-3 py-1",
        )}
        style={{ fontSize: `calc(clamp(14px, 2.5cqw, 46px) * ${style.size / 100})`, color: style.color }}
      >
        {text.split("\n").map((line, i) => (
          <div key={i} dir="auto">
            {line}
          </div>
        ))}
      </div>
    </div>
  );
});
