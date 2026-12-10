import { Download, FileCode2, HardDriveDownload, Loader2, PackageOpen, ShieldAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useT } from "../i18n";
import { cn } from "../utils/cn";

const EXE_ZIP = "./MO-PLAYER-Windows-x64.zip";
// Web zip generated on-fly via save button
const WEB_ZIP = "";

type Avail = "checking" | "ok" | "missing";

function useAvailability(urls: string[]) {
  const key = urls.join("|");
  const [state, setState] = useState<Record<string, Avail>>({});
  const seq = useRef(0);
  useEffect(() => {
    const id = ++seq.current;
    setState(() => Object.fromEntries(urls.map((u) => [u, "checking" as Avail])));
    urls.forEach((u) => {
      fetch(u, { method: "HEAD" })
        .then((r) => {
          if (id !== seq.current) return;
          // 405 = server refuses HEAD but the file is there
          const ok = r.ok || r.status === 405;
          setState((s) => ({ ...s, [u]: ok ? "ok" : "missing" }));
        })
        .catch(() => {
          if (id !== seq.current) return;
          setState((s) => ({ ...s, [u]: "missing" }));
        });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return state;
}

interface Props {
  /** "strip" for the welcome screen, "card" for dialogs */
  variant?: "strip" | "card";
  onSaveCopy: () => void;
}

export function DownloadPanel({ variant = "card", onSaveCopy }: Props) {
  const { t, dir } = useT();
  const avail = useAvailability([EXE_ZIP, WEB_ZIP]);
  const [busy, setBusy] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const strip = variant === "strip";

  const exe = avail[EXE_ZIP] ?? "checking";
  const web = avail[WEB_ZIP] ?? "checking";

  const download = (url: string, id: string) => {
    setFailed(false);
    setBusy(id);
    const a = document.createElement("a");
    a.href = url;
    a.download = "";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => setBusy(null), 2500);
  };

  const Row = ({
    id,
    state,
    icon: Icon,
    title,
    desc,
    button,
    onClick,
    primary,
  }: {
    id: string;
    state: Avail;
    icon: typeof Download;
    title: string;
    desc: string;
    button: string;
    onClick: () => void;
    primary?: boolean;
  }) => {
    const ready = state === "ok";
    const loading = state === "checking" || busy === id;
    return (
      <div
        className={cn(
          "flex items-center gap-3 rounded-xl border p-3",
          primary ? "border-accent/40 bg-accent/[0.07]" : "border-white/[0.08] bg-white/[0.03]",
        )}
      >
        <span
          className={cn(
            "grid h-9 w-9 shrink-0 place-items-center rounded-lg",
            primary ? "bg-accent/20 text-accent" : "bg-white/[0.06] text-slate-400",
          )}
        >
          <Icon size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] font-medium text-white">{title}</div>
          <div className="line-clamp-2 text-[11px] leading-snug text-slate-500">
            {state === "missing" ? t("dl_unavailable") : desc}
          </div>
        </div>
        <button
          type="button"
          disabled={!ready || loading}
          onClick={onClick}
          className={cn(
            "flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition active:scale-95 disabled:opacity-45",
            primary ? "bg-accent text-white hover:brightness-110" : "bg-white/10 text-slate-100 hover:bg-white/20",
          )}
        >
          {loading ? <Loader2 size={14} className="anim-spin" /> : <Download size={14} />}
          {loading ? t("dl_busy") : button}
        </button>
      </div>
    );
  };

  return (
    <div dir={dir} className={cn("space-y-2.5", strip && "space-y-2")}>

      <Row
        id="exe"
        state={exe}
        icon={PackageOpen}
        title={t("dl_exe")}
        desc={t("dl_exe_desc")}
        button={t("dl_exe_btn")}
        primary
        onClick={() => download(EXE_ZIP, "exe")}
      />

      <div className="flex flex-col gap-2.5">
        <div className="min-w-0 flex-1">
          <Row
            id="web"
            state={web}
            icon={FileCode2}
            title={t("dl_web")}
            desc={t("dl_web_desc")}
            button={t("dl_web_btn")}
            onClick={() => download(WEB_ZIP, "web")}
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex h-full items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-slate-400">
              <HardDriveDownload size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium text-white">{t("save_app")}</div>
              <div className="line-clamp-2 text-[11px] leading-snug text-slate-500">{t("save_app_hint")}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                setFailed(false);
                try {
                  onSaveCopy();
                } catch {
                  setFailed(true);
                }
              }}
              className="flex shrink-0 items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-slate-100 transition hover:bg-white/20 active:scale-95"
            >
              <HardDriveDownload size={14} />
              {t("save_app")}
            </button>
          </div>
        </div>
      </div>

      {(failed || exe === "missing") && (
        <p className="flex items-start gap-1.5 rounded-lg bg-amber-400/10 px-3 py-2 text-[11px] leading-relaxed text-amber-200">
          <ShieldAlert size={13} className="mt-0.5 shrink-0" />
          {t("dl_unavailable")}
        </p>
      )}
      {exe === "ok" && (
        <p className="px-1 text-[11px] leading-relaxed text-slate-500">{t("dl_screen")}</p>
      )}
    </div>
  );
}
