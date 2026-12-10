import { useEffect, useRef, useState } from "react";
import { DownloadPanel } from "./DownloadPanel";
import { useT, type Key } from "../i18n";
import type { PlaylistItem } from "../types";
import { fmtSize, fmtTime } from "../utils";
import { Kbd, Modal } from "./ui";

export function UrlDialog({ onClose, onSubmit }: { onClose: () => void; onSubmit: (url: string) => void }) {
  const { t, dir } = useT();
  const [url, setUrl] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const submit = () => {
    const v = url.trim();
    if (v) onSubmit(v);
  };
  return (
    <Modal title={t("url_title")} onClose={onClose}>
      <p className="mb-3 text-xs text-slate-400">{t("url_hint")}</p>
      <input
        ref={ref}
        dir="ltr"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") submit();
          if (e.key === "Escape") onClose();
        }}
        placeholder="https://example.com/video.mp4"
        className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-accent/70"
      />
      <div dir={dir} className="mt-4 flex justify-end gap-2">
        <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-xs text-slate-300 hover:bg-white/10">
          {t("cancel")}
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={!url.trim()}
          className="rounded-lg bg-accent px-5 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-40"
        >
          {t("play")}
        </button>
      </div>
    </Modal>
  );
}

interface InfoProps {
  item: PlaylistItem | null;
  duration: number;
  width: number;
  height: number;
  onClose: () => void;
}

export function InfoDialog({ item, duration, width, height, onClose }: InfoProps) {
  const { t } = useT();
  const rows: [string, string][] = item
    ? [
        [t("info_name"), item.name],
        [t("info_type"), item.kind === "audio" ? t("type_audio") : t("type_video")],
        [t("info_size"), item.size != null ? fmtSize(item.size) : "—"],
        [t("info_duration"), duration ? fmtTime(duration, duration >= 3600) : "—"],
        ...(item.kind === "video" && width ? ([[t("info_res"), `${width} × ${height}`]] as [string, string][]) : []),
        [t("info_source"), item.source === "file" ? t("info_local") : t("info_net")],
      ]
    : [];
  return (
    <Modal title={t("info_title")} onClose={onClose}>
      {item ? (
        <dl className="space-y-2.5 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex gap-4">
              <dt className="w-24 shrink-0 text-slate-500">{k}</dt>
              <dd dir="auto" className="min-w-0 flex-1 break-words text-slate-200">
                {v}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="text-sm text-slate-400">{t("no_media")}</p>
      )}
    </Modal>
  );
}

const SHORTCUTS: [string, Key][] = [
  ["Space", "sc_play"],
  ["← / →", "sc_seek"],
  ["Shift / Ctrl + ← →", "sc_seek_mod"],
  ["↑ / ↓", "sc_volume"],
  ["M", "sc_mute"],
  ["F / Enter", "sc_full"],
  ["[  ]  \\", "sc_speed"],
  [",  .", "sc_frame"],
  ["PgUp / PgDn", "sc_prevnext"],
  ["S", "sc_shot"],
  ["L", "sc_ab"],
  ["V", "sc_subs"],
  ["Z / X", "sc_subdelay"],
  ["P", "sc_panel"],
  ["T", "sc_pip"],
  ["0 – 9", "sc_jump"],
  ["Ctrl+O", "sc_open"],
  ["Ctrl+U", "sc_openurl"],
  ["Ctrl+W", "sc_close"],
  ["I", "sc_info"],
];

export function HelpDialog({ onClose, onSaveApp }: { onClose: () => void; onSaveApp?: () => void }) {
  const { t, dir } = useT();
  return (
    <Modal title={t("help_title")} onClose={onClose} width="max-w-xl">
      <ul className="grid max-h-[38vh] grid-cols-1 gap-x-8 gap-y-2 overflow-y-auto pe-1 sm:grid-cols-2">
        {SHORTCUTS.map(([keys, desc]) => (
          <li key={desc} className="flex items-center justify-between gap-3 text-[13px]">
            <span className="text-slate-300">{t(desc)}</span>
            <Kbd>{keys}</Kbd>
          </li>
        ))}
      </ul>
      {onSaveApp && (
        <div className="mt-4 border-t border-white/[0.07] pt-3">
          <DownloadPanel variant="card" onSaveCopy={onSaveApp} />
        </div>
      )}
      <div dir={dir} className="mt-2" />
    </Modal>
  );
}
