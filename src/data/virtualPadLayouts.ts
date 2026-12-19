export type PadButtonId =
  | 'lstick'
  | 'dpad'
  | 'l1'
  | 'l2'
  | 'r1'
  | 'r2'
  | 'triangle'
  | 'circle'
  | 'cross'
  | 'square'
  | 'rstick'
  | 'select'
  | 'start';

export type PadPresetId = 'combat-pillarbox' | 'kh2-shortcut-pro' | 'widescreen-compact';

export type GameplaySceneId = 'limit-form' | 'limit-gauge' | 'shortcuts';

export interface PadButtonConfig {
  id: PadButtonId;
  label: string;
  shortLabel: string;
  khRole: string;
  shortcutSpell?: string;
  x: number; // percentage 0-100 across inner landscape viewport width
  y: number; // percentage 0-100 across inner landscape viewport height
  size: number; // base diameter/width in px at 1.0x scale (inside ~810px wide frame)
  group: 'left' | 'right' | 'shoulder' | 'system';
  optional?: boolean;
}

export interface GameplayScene {
  id: GameplaySceneId;
  label: string;
  shortLabel: string;
  imageUrl: string;
  description: string;
}

export interface HudExclusionZone {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  scenes?: GameplaySceneId[];
}

export interface PadPresetMeta {
  id: PadPresetId;
  name: string;
  subtitle: string;
  aspectNote: string;
  buttons: Record<PadButtonId, PadButtonConfig>;
}

export const GAMEPLAY_SCENES: GameplayScene[] = [
  {
    id: 'limit-form',
    label: 'Commands & Limit Form',
    shortLabel: 'Limit Form',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19-03-43-40-988_com.google.android.youtube_fd853c48.jpg',
    description:
      'Menu Commands dan Forms (Limit Form) di kiri bawah, HP/MP/Drive di kanan bawah, serta HP Boss di kanan atas.',
  },
  {
    id: 'limit-gauge',
    label: 'Stop Command & Limit Gauge',
    shortLabel: 'Limit Gauge',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19-03-43-32-309_com.google.android.youtube_a197bd4c.jpg',
    description:
      'Menu Commands penuh (Attack, Summon, Party, Stop) di kiri bawah dan bar Limit Gauge kuning di kanan atas.',
  },
  {
    id: 'shortcuts',
    label: 'L1 Shortcuts Magic Menu',
    shortLabel: 'Shortcuts (L1)',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-19-03-42-50-230_com.google.android.youtube_4d466102.jpg',
    description:
      'Saat menahan L1: ○ Reflera · △ Fira · □ Blizzara · ✕ Thundara muncul di kiri bawah — pastikan L1 & tombol wajah mudah ditekan bersamaan.',
  },
];

// HUD zones mapped directly from the attached 4:3 pillarboxed YouTube screenshots inside a 19.5:9 frame
export const HUD_EXCLUSION_ZONES: HudExclusionZone[] = [
  {
    id: 'commands',
    label: 'COMMANDS / SHORTCUTS',
    x: 10.6,
    y: 66.5,
    w: 23.6,
    h: 30.0,
  },
  {
    id: 'player-hud',
    label: 'HP · MP · DRIVE',
    x: 66.2,
    y: 72.5,
    w: 23.2,
    h: 23.2,
  },
  {
    id: 'boss-hp',
    label: 'BOSS HP',
    x: 64.2,
    y: 4.8,
    w: 24.8,
    h: 12.6,
  },
  {
    id: 'action-center',
    label: 'ARENA UTAMA',
    x: 34.5,
    y: 26.0,
    w: 30.5,
    h: 56.0,
  },
];

const createBaseButtons = (
  overrides: Partial<Record<PadButtonId, Partial<PadButtonConfig>>>
): Record<PadButtonId, PadButtonConfig> => {
  const base: Record<PadButtonId, PadButtonConfig> = {
    lstick: {
      id: 'lstick',
      label: 'Left Analog (Move)',
      shortLabel: 'L',
      khRole: 'Gerak & arah kombo / Dodge',
      x: 10.6,
      y: 49.0,
      size: 92,
      group: 'left',
    },
    dpad: {
      id: 'dpad',
      label: 'D-Pad (Commands)',
      shortLabel: 'D',
      khRole: 'Pilih menu Attack / Magic / Forms / Stop',
      x: 22.8,
      y: 47.0,
      size: 74,
      group: 'left',
    },
    l1: {
      id: 'l1',
      label: 'L1 (Shortcuts)',
      shortLabel: 'L1',
      khRole: 'Tahan untuk sihir cepat (Reflera, Fira, dll.)',
      x: 11.4,
      y: 19.5,
      size: 62,
      group: 'shoulder',
    },
    l2: {
      id: 'l2',
      label: 'L2 (Camera)',
      shortLabel: 'L2',
      khRole: 'Geser kamera / reset pandang kiri',
      x: 21.8,
      y: 18.0,
      size: 50,
      group: 'shoulder',
    },
    r1: {
      id: 'r1',
      label: 'R1 (Lock-On)',
      shortLabel: 'R1',
      khRole: 'Kunci target boss agar selalu fokus',
      x: 90.2,
      y: 23.0,
      size: 62,
      group: 'shoulder',
    },
    r2: {
      id: 'r2',
      label: 'R2 (Switch / Scroll)',
      shortLabel: 'R2',
      khRole: 'Ganti target atau gulir command cepat',
      x: 79.4,
      y: 23.0,
      size: 50,
      group: 'shoulder',
    },
    triangle: {
      id: 'triangle',
      label: '△ (Reaction)',
      shortLabel: '△',
      khRole: 'Reaction Command / Shortcut: Fira',
      shortcutSpell: 'Fira',
      x: 89.2,
      y: 38.0,
      size: 46,
      group: 'right',
    },
    circle: {
      id: 'circle',
      label: '○ (Jump)',
      shortLabel: '○',
      khRole: 'Lompat / Shortcut: Reflera',
      shortcutSpell: 'Reflera',
      x: 94.8,
      y: 51.0,
      size: 45,
      group: 'right',
    },
    square: {
      id: 'square',
      label: '□ (Guard / Roll)',
      shortLabel: '□',
      khRole: 'Guard / Dodge Roll / Shortcut: Blizzara',
      shortcutSpell: 'Blizzara',
      x: 83.4,
      y: 51.0,
      size: 46,
      group: 'right',
    },
    cross: {
      id: 'cross',
      label: '✕ (Attack)',
      shortLabel: '✕',
      khRole: 'Serang / Konfirmasi / Shortcut: Thundara',
      shortcutSpell: 'Thundara',
      x: 89.2,
      y: 63.5,
      size: 50,
      group: 'right',
    },
    rstick: {
      id: 'rstick',
      label: 'Right Analog (Camera)',
      shortLabel: 'R',
      khRole: 'Putar kamera bebas (opsional)',
      x: 73.2,
      y: 58.0,
      size: 62,
      group: 'right',
      optional: true,
    },
    select: {
      id: 'select',
      label: 'Select',
      shortLabel: 'SEL',
      khRole: 'First-person / UI opsional',
      x: 39.5,
      y: 14.5,
      size: 46,
      group: 'system',
    },
    start: {
      id: 'start',
      label: 'Start (Pause)',
      shortLabel: 'START',
      khRole: 'Pause / Menu Equipment & Abilities',
      x: 56.5,
      y: 14.5,
      size: 48,
      group: 'system',
    },
  };

  (Object.keys(overrides) as PadButtonId[]).forEach((key) => {
    const patch = overrides[key];
    if (patch) {
      base[key] = { ...base[key], ...patch };
    }
  });

  return base;
};

export const PAD_PRESETS: Record<PadPresetId, PadPresetMeta> = {
  'combat-pillarbox': {
    id: 'combat-pillarbox',
    name: 'Combat 4:3 (Rekomendasi)',
    subtitle: 'Cocok dengan screenshot — nol menutupi HUD & arena tengah',
    aspectNote: 'Optimal untuk 4:3 di layar 19.5:9 / 20:9',
    buttons: createBaseButtons({
      lstick: { x: 10.6, y: 49.0, size: 92 },
      dpad: { x: 22.8, y: 46.5, size: 74 },
      l1: { x: 11.4, y: 19.5, size: 62 },
      l2: { x: 21.8, y: 18.0, size: 50 },
      r1: { x: 90.2, y: 23.0, size: 62 },
      r2: { x: 79.4, y: 23.0, size: 50 },
      triangle: { x: 89.2, y: 38.0, size: 46 },
      circle: { x: 94.8, y: 51.0, size: 45 },
      square: { x: 83.4, y: 51.0, size: 46 },
      cross: { x: 89.2, y: 63.5, size: 50 },
      rstick: { x: 73.2, y: 58.0, size: 62 },
    }),
  },
  'kh2-shortcut-pro': {
    id: 'kh2-shortcut-pro',
    name: 'Shortcut Pro (L1 + Magic)',
    subtitle: 'L1 diperbesar & lebih dekat untuk spam Reflera / Fira saat bergerak',
    aspectNote: 'Enak untuk main 2 jempol + telunjuk kiri (claw ringan)',
    buttons: createBaseButtons({
      lstick: { x: 11.2, y: 52.5, size: 96 },
      dpad: { x: 24.4, y: 35.0, size: 68 },
      l1: { x: 11.8, y: 22.0, size: 72 },
      l2: { x: 22.2, y: 16.5, size: 48 },
      r1: { x: 90.4, y: 22.5, size: 68 },
      r2: { x: 78.6, y: 22.5, size: 54 },
      triangle: { x: 88.2, y: 36.5, size: 50 },
      circle: { x: 94.6, y: 49.5, size: 48 },
      square: { x: 81.8, y: 51.0, size: 50 },
      cross: { x: 88.4, y: 64.0, size: 52 },
      rstick: { x: 71.8, y: 56.0, size: 58 },
    }),
  },
  'widescreen-compact': {
    id: 'widescreen-compact',
    name: 'Ringkas 16:9',
    subtitle: 'Semua tombol ditarik merapat ke tepi bawah untuk layar lebar penuh',
    aspectNote: 'Untuk pengguna patch widescreen / tanpa black bar',
    buttons: createBaseButtons({
      lstick: { x: 11.5, y: 74.0, size: 88 },
      dpad: { x: 10.5, y: 40.0, size: 66 },
      l1: { x: 10.0, y: 15.0, size: 58 },
      l2: { x: 20.5, y: 15.0, size: 48 },
      r1: { x: 90.5, y: 15.0, size: 58 },
      r2: { x: 80.0, y: 15.0, size: 48 },
      triangle: { x: 88.8, y: 51.0, size: 44 },
      circle: { x: 94.5, y: 64.5, size: 44 },
      square: { x: 83.0, y: 64.5, size: 44 },
      cross: { x: 88.8, y: 78.0, size: 48 },
      rstick: { x: 73.0, y: 75.0, size: 58 },
    }),
  },
};

export const PAD_BUTTON_ORDER: PadButtonId[] = [
  'lstick',
  'dpad',
  'l1',
  'l2',
  'r1',
  'r2',
  'triangle',
  'circle',
  'square',
  'cross',
  'rstick',
  'select',
  'start',
];

export const clonePresetButtons = (
  presetId: PadPresetId
): Record<PadButtonId, PadButtonConfig> => {
  const src = PAD_PRESETS[presetId].buttons;
  const copy = {} as Record<PadButtonId, PadButtonConfig>;
  PAD_BUTTON_ORDER.forEach((id) => {
    copy[id] = { ...src[id] };
  });
  return copy;
};
