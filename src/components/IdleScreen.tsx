import { Download, FolderOpen, Link2, MonitorPlay, Play } from "lucide-react";
import { useT } from "../i18n";
import logoUrl from "../assets/logo.png";
import { DownloadPanel } from "./DownloadPanel";
import { Logo } from "./ui";

interface Props {
  onOpen: () => void;
  onFolder: () => void;
  onUrl: () => void;
  onDemo: () => void;
  onSaveCopy: () => void;
  canInstall: boolean;
  isDesktop?: boolean;
  onInstall: () => void;
}

export function IdleScreen({ onOpen, onFolder, onUrl, onDemo, onSaveCopy, canInstall, onInstall, isDesktop }: Props) {
  const { t, dir } = useT();
  return (
    <div
      dir={dir}
      className="absolute inset-0 flex flex-col items-center justify-center gap-5 overflow-y-auto bg-[#05070a] px-6 py-8 text-center"
    >
      {/* Wolf theme background */}
      <div className="absolute inset-0 z-0 opacity-30">
        <img src={logoUrl} alt="" className="h-full w-full object-cover blur-3xl scale-125 saturate-150 brightness-75" />
      </div>
      <div className="absolute inset-0 z-0 bg-[#05070a]/40 backdrop-blur-[2px]" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#05070a] via-transparent to-transparent" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#05070a]/80 via-transparent to-transparent opacity-60" />


      {/* decorative equalizer */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-24 items-end justify-center gap-1.5 opacity-[0.1]" aria-hidden>
        {Array.from({ length: 48 }).map((_, i) => (
          <span
            key={i}
            className="h-full w-1.5 origin-bottom rounded-t bg-accent"
            style={{
              animation: `eqbar ${1.1 + ((i * 37) % 10) / 10}s ease-in-out infinite`,
              animationDelay: `${-((i * 53) % 17) / 10}s`,
            }}
          />
        ))}
      </div>

      <div className="anim-float relative shrink-0 z-10">
        <div className="absolute inset-0 -z-10 scale-150 rounded-full bg-accent/30 blur-3xl" />
        <Logo size={140} className="border-2 border-accent/40 shadow-2xl" />
      </div>

      <div className="shrink-0">
        <h1 className="text-3xl font-bold tracking-wide text-white">{t("app_name")}</h1>
        <p className="mt-1.5 text-sm text-slate-400">{t("tagline")}</p>
      </div>

      <div className="flex flex-wrap shrink-0 items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={onOpen}
          className="flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition hover:brightness-110 active:scale-95"
        >
          <Play size={16} fill="currentColor" />
          {t("idle_open")}
        </button>
        <button
          type="button"
          onClick={onFolder}
          className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2.5 text-sm text-slate-200 transition hover:bg-white/10 active:scale-95"
        >
          <FolderOpen size={16} />
          {t("open_folder")}
        </button>
        <button
          type="button"
          onClick={onUrl}
          className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2.5 text-sm text-slate-200 transition hover:bg-white/10 active:scale-95"
        >
          <Link2 size={16} />
          {t("open_url")}
        </button>
        <button
          type="button"
          onClick={onDemo}
          className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2.5 text-sm text-slate-200 transition hover:bg-white/10 active:scale-95"
        >
          <MonitorPlay size={16} />
          {t("idle_demo")}
        </button>
        {canInstall && (
          <button
            type="button"
            onClick={onInstall}
            className="flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2.5 text-xs text-accent transition hover:bg-accent/20"
          >
            <Download size={14} />
            {t("install_app")}
          </button>
        )}
      </div>

      <div className="shrink-0 space-y-0.5 text-xs text-slate-500">
        <p>{t("idle_drop")}</p>
        <p dir="ltr" className="font-mono text-[11px] text-slate-600">
          {t("idle_formats")}
        </p>
      </div>

      <div className="w-full max-w-xl shrink-0">
        {!isDesktop && <DownloadPanel variant="strip" onSaveCopy={onSaveCopy} />}
      </div>
    </div>
  );
}
