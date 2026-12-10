import {
  Camera,
  Captions,
  CircleX,
  Download,
  FastForward,
  FilePlus2,
  FlipHorizontal2,
  FolderOpen,
  Gauge,
  HardDriveDownload,
  Info,
  Keyboard,
  Languages,
  Link2,
  Maximize,
  Minimize,
  PanelRight,
  Palette,
  Pause,
  PictureInPicture2,
  Play,
  Repeat,
  Rewind,
  RotateCcw,
  Shuffle,
  SkipBack,
  SkipForward,
  SlidersVertical,
  Square,
  StepBack,
  StepForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { Key } from "./i18n";
import {
  ACCENTS,
  ASPECTS,
  EQ_PRESETS,
  SPEEDS,
  type Accent,
  type Aspect,
  type Lang,
  type MenuEntry,
  type PlayMode,
} from "./types";

export interface MenuState {
  playing: boolean;
  hasMedia: boolean;
  speed: number;
  playMode: PlayMode;
  aspect: Aspect;
  flip: boolean;
  muted: boolean;
  subsEnabled: boolean;
  hasSub: boolean;
  panelOpen: boolean;
  showStatus: boolean;
  accent: Accent;
  lang: Lang;
  eqPreset: string;
  fullscreen: boolean;
  canInstall: boolean;
  /** true when the whole app is inlined in a single HTML file (production build) */
  standalone: boolean;
}

export interface Actions {
  openFiles(): void;
  openFolder(): void;
  openUrl(): void;
  addFiles(): void;
  closeFile(): void;
  showInfo(): void;
  togglePlay(): void;
  stop(): void;
  prev(): void;
  next(): void;
  seekBy(d: number): void;
  frameStep(d: 1 | -1): void;
  setSpeed(s: number): void;
  toggleAB(): void;
  setPlayMode(m: PlayMode): void;
  setAspect(a: Aspect): void;
  toggleFlip(): void;
  resetVideo(): void;
  screenshot(): void;
  toggleMute(): void;
  changeVolume(d: number): void;
  setEqPreset(id: string): void;
  loadSub(): void;
  toggleSubs(): void;
  subDelay(d: number): void;
  removeSub(): void;
  toggleFullscreen(): void;
  togglePanel(): void;
  toggleStatus(): void;
  togglePip(): void;
  setAccent(a: Accent): void;
  setLang(l: Lang): void;
  showHelp(): void;
  showDownloads(): void;
  saveApp(): void;
  install(): void;
}

type T = (k: Key) => string;

export const aspectLabel = (t: T, a: Aspect) =>
  a === "auto" ? t("asp_auto") : a === "stretch" ? t("asp_stretch") : a === "crop" ? t("asp_crop") : a;

export function buildSpeedMenu(s: MenuState, a: Actions): MenuEntry[] {
  return SPEEDS.map((v) => ({
    type: "item" as const,
    label: `${v.toFixed(2).replace(/0$/, "")}×`,
    checked: s.speed === v,
    onClick: () => a.setSpeed(v),
  }));
}

export function buildMenu(t: T, s: MenuState, a: Actions): MenuEntry[] {
  const sep: MenuEntry = { type: "sep" };
  const off = !s.hasMedia;
  return [
    {
      type: "sub",
      label: t("m_file"),
      icon: FolderOpen,
      items: [
        { type: "item", label: t("open_file"), shortcut: "Ctrl+O", icon: FolderOpen, onClick: a.openFiles },
        { type: "item", label: t("open_folder"), icon: FolderOpen, onClick: a.openFolder },
        { type: "item", label: t("open_url"), shortcut: "Ctrl+U", icon: Link2, onClick: a.openUrl },
        { type: "item", label: t("add_files"), icon: FilePlus2, onClick: a.addFiles },
        sep,
        { type: "item", label: t("properties"), shortcut: "I", icon: Info, disabled: off, onClick: a.showInfo },
        { type: "item", label: t("close_file"), shortcut: "Ctrl+W", icon: CircleX, disabled: off, onClick: a.closeFile },
        sep,
        { type: "item", label: t("dl_title"), icon: Download, onClick: a.showDownloads },
      ],
    },
    {
      type: "sub",
      label: t("m_play"),
      icon: Play,
      items: [
        {
          type: "item",
          label: s.playing ? t("pause") : t("play"),
          shortcut: "Space",
          icon: s.playing ? Pause : Play,
          onClick: a.togglePlay,
        },
        { type: "item", label: t("stop"), icon: Square, disabled: off, onClick: a.stop },
        { type: "item", label: t("prev"), shortcut: "PgUp", icon: SkipBack, onClick: a.prev },
        { type: "item", label: t("next"), shortcut: "PgDn", icon: SkipForward, onClick: a.next },
        sep,
        { type: "item", label: t("back10"), shortcut: "←", icon: Rewind, disabled: off, onClick: () => a.seekBy(-10) },
        { type: "item", label: t("fwd10"), shortcut: "→", icon: FastForward, disabled: off, onClick: () => a.seekBy(10) },
        { type: "item", label: t("frame_back"), shortcut: ",", icon: StepBack, disabled: off, onClick: () => a.frameStep(-1) },
        { type: "item", label: t("frame_step"), shortcut: ".", icon: StepForward, disabled: off, onClick: () => a.frameStep(1) },
        sep,
        {
          type: "sub",
          label: t("speed"),
          icon: Gauge,
          items: [
            ...buildSpeedMenu(s, a),
            sep,
            { type: "item", label: t("speed_reset"), shortcut: "\\", onClick: () => a.setSpeed(1) },
          ],
        },
        { type: "item", label: t("ab_loop"), shortcut: "L", icon: Repeat, disabled: off, onClick: a.toggleAB },
        {
          type: "sub",
          label: t("play_mode"),
          icon: Shuffle,
          items: (
            [
              ["sequential", "mode_seq"],
              ["all", "mode_all"],
              ["one", "mode_one"],
              ["shuffle", "mode_shuffle"],
            ] as [PlayMode, Key][]
          ).map(([m, k]) => ({
            type: "item" as const,
            label: t(k),
            checked: s.playMode === m,
            onClick: () => a.setPlayMode(m),
          })),
        },
      ],
    },
    {
      type: "sub",
      label: t("m_video"),
      icon: Maximize,
      items: [
        {
          type: "sub",
          label: t("aspect"),
          items: ASPECTS.map((asp) => ({
            type: "item" as const,
            label: aspectLabel(t, asp),
            checked: s.aspect === asp,
            onClick: () => a.setAspect(asp),
          })),
        },
        { type: "item", label: t("flip"), icon: FlipHorizontal2, checked: s.flip, onClick: a.toggleFlip },
        { type: "item", label: t("reset_video"), icon: RotateCcw, onClick: a.resetVideo },
        sep,
        { type: "item", label: t("screenshot"), shortcut: "S", icon: Camera, disabled: off, onClick: a.screenshot },
      ],
    },
    {
      type: "sub",
      label: t("m_audio"),
      icon: Volume2,
      items: [
        {
          type: "item",
          label: s.muted ? t("unmute") : t("mute"),
          shortcut: "M",
          icon: s.muted ? VolumeX : Volume2,
          onClick: a.toggleMute,
        },
        { type: "item", label: t("vol_up"), shortcut: "↑", onClick: () => a.changeVolume(0.05) },
        { type: "item", label: t("vol_down"), shortcut: "↓", onClick: () => a.changeVolume(-0.05) },
        sep,
        {
          type: "sub",
          label: t("equalizer"),
          icon: SlidersVertical,
          items: Object.keys(EQ_PRESETS).map((id) => ({
            type: "item" as const,
            label: t(("eq_" + id) as Key),
            checked: s.eqPreset === id,
            onClick: () => a.setEqPreset(id),
          })),
        },
      ],
    },
    {
      type: "sub",
      label: t("m_sub"),
      icon: Captions,
      items: [
        { type: "item", label: t("load_sub"), icon: FolderOpen, onClick: a.loadSub },
        {
          type: "item",
          label: t("toggle_subs"),
          shortcut: "V",
          checked: s.subsEnabled,
          disabled: !s.hasSub,
          onClick: a.toggleSubs,
        },
        sep,
        { type: "item", label: t("sub_earlier"), shortcut: "Z", disabled: !s.hasSub, onClick: () => a.subDelay(-0.1) },
        { type: "item", label: t("sub_later"), shortcut: "X", disabled: !s.hasSub, onClick: () => a.subDelay(0.1) },
        sep,
        { type: "item", label: t("remove_sub"), disabled: !s.hasSub, onClick: a.removeSub },
      ],
    },
    {
      type: "sub",
      label: t("m_view"),
      icon: PanelRight,
      items: [
        {
          type: "item",
          label: s.fullscreen ? t("exit_fullscreen") : t("fullscreen"),
          shortcut: "F",
          icon: s.fullscreen ? Minimize : Maximize,
          onClick: a.toggleFullscreen,
        },
        { type: "item", label: t("pip"), shortcut: "T", icon: PictureInPicture2, disabled: off, onClick: a.togglePip },
        sep,
        { type: "item", label: t("toggle_panel"), shortcut: "P", icon: PanelRight, checked: s.panelOpen, onClick: a.togglePanel },
        { type: "item", label: t("status_bar"), checked: s.showStatus, onClick: a.toggleStatus },
        sep,
        {
          type: "sub",
          label: t("theme"),
          icon: Palette,
          items: ACCENTS.map((ac) => ({
            type: "item" as const,
            label: t(("acc_" + ac.id) as Key),
            checked: s.accent === ac.id,
            onClick: () => a.setAccent(ac.id),
          })),
        },
        {
          type: "sub",
          label: t("language"),
          icon: Languages,
          items: [
            { type: "item", label: "العربية", checked: s.lang === "ar", onClick: () => a.setLang("ar") },
            { type: "item", label: "English", checked: s.lang === "en", onClick: () => a.setLang("en") },
          ],
        },
      ],
    },
    {
      type: "sub",
      label: t("m_help"),
      icon: Keyboard,
      items: [
        { type: "item", label: t("shortcuts"), shortcut: "F1", icon: Keyboard, onClick: a.showHelp },
        { type: "item", label: t("dl_title"), icon: Download, onClick: a.showDownloads },
        ...(s.standalone
          ? ([{ type: "item", label: t("save_app"), icon: HardDriveDownload, onClick: a.saveApp }] as MenuEntry[])
          : []),
        ...((s.canInstall || s.standalone)
          ? ([sep, ...(s.canInstall
              ? [{ type: "item", label: t("install_app"), icon: Download, onClick: a.install }]
              : [])] as MenuEntry[])
          : []),
      ],
    },
  ];
}

export function buildContextMenu(t: T, s: MenuState, a: Actions): MenuEntry[] {
  return [
    {
      type: "item",
      label: s.playing ? t("pause") : t("play"),
      shortcut: "Space",
      icon: s.playing ? Pause : Play,
      onClick: a.togglePlay,
    },
    { type: "item", label: t("stop"), icon: Square, disabled: !s.hasMedia, onClick: a.stop },
    { type: "sep" },
    ...buildMenu(t, s, a),
  ];
}
