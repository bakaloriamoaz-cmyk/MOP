import { fmtTime, useMediaTime } from "../utils";

export function TimeDisplay({ video, duration, className }: { video: HTMLVideoElement | null; duration: number; className?: string }) {
  const t = useMediaTime(video, 1);
  const hours = duration >= 3600;
  return (
    <span dir="ltr" className={className ?? "font-mono text-xs tabular-nums text-slate-300"}>
      {fmtTime(t, hours)}
      <span className="mx-1 text-slate-600">/</span>
      {duration ? fmtTime(duration, hours) : "--:--"}
    </span>
  );
}
