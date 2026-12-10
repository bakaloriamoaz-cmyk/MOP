export const DEFAULT_KEYMAP: Record<string, string> = {
  play: " ",
  stop: "",
  prev: "pageup",
  next: "pagedown",
  seekBack: "arrowleft",
  seekFwd: "arrowright",
  frameBack: ",",
  frameFwd: ".",
  volUp: "arrowup",
  volDown: "arrowdown",
  mute: "m",
  speedDown: "[",
  speedUp: "]",
  speedReset: "\\",
  ab: "l",
  full: "f",
  panel: "p",
  pip: "t",
  subs: "v",
  subDelayDown: "z",
  subDelayUp: "x",
  screenshot: "s",
  open: "ctrl+o",
  openUrl: "ctrl+u",
  close: "ctrl+w",
  info: "i"
};

export const ACTION_LABELS: Record<string, string> = {
  play: "play_pause", stop: "stop", prev: "prev", next: "next",
  seekBack: "back10", seekFwd: "fwd10", frameBack: "frame_back", frameFwd: "frame_step",
  volUp: "vol_up", volDown: "vol_down", mute: "mute",
  speedDown: "sc_speed", speedUp: "sc_speed", speedReset: "speed_reset",
  ab: "ab_loop", full: "fullscreen", panel: "toggle_panel", pip: "pip",
  subs: "toggle_subs", subDelayDown: "sub_earlier", subDelayUp: "sub_later",
  screenshot: "screenshot", open: "open_file", openUrl: "open_url", close: "close_file", info: "properties"
};

export function formatKey(k: string) {
  if (k === " ") return "Space";
  return k.split("+").map(p => p.charAt(0).toUpperCase() + p.slice(1)).join("+");
}
