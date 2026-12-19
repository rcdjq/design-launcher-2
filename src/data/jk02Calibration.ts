export type Jk02HotspotId =
  | 'l1'
  | 'l2'
  | 'r1'
  | 'r2'
  | 'lstick'
  | 'dpad'
  | 'share'
  | 'select'
  | 'y'
  | 'b'
  | 'a'
  | 'x'
  | 'rstick'
  | 'start'
  | 'home';

export interface Jk02Hotspot {
  id: Jk02HotspotId;
  jk02Label: string;
  ps2Role: string;
  // Coordinates (%) relative to jk02_full.png (680x285)
  x: number;
  y: number;
  w: number;
  h: number;
  shape: 'circle' | 'pill';
  gamepadBtnIndex?: number;
}

export interface Jk02CalibrationSettings {
  leftDeadzone: number; // 0 - 35%
  rightDeadzone: number; // 0 - 35%
  triggerThreshold: number; // 5 - 80%
  leftCenterOffsetX: number; // -0.25 to +0.25
  leftCenterOffsetY: number;
  rightCenterOffsetX: number;
  rightCenterOffsetY: number;
  invertRightY: boolean;
  faceMappingMode: 'ps2-positional' | 'nintendo-label';
}

export const DEFAULT_JK02_CALIBRATION: Jk02CalibrationSettings = {
  leftDeadzone: 12,
  rightDeadzone: 14,
  triggerThreshold: 20,
  leftCenterOffsetX: 0,
  leftCenterOffsetY: 0,
  rightCenterOffsetX: 0,
  rightCenterOffsetY: 0,
  invertRightY: false,
  faceMappingMode: 'ps2-positional',
};

export const JK02_SPRITES = {
  full: '/assets/jk02/jk02_full.png',
  leftGrip: '/assets/jk02/jk02_left_grip.png',
  rightGrip: '/assets/jk02/jk02_right_grip.png',
};

// Mapped precisely onto the cropped 680x285 JK02 telescopic sprite
export const JK02_HOTSPOTS: Jk02Hotspot[] = [
  {
    id: 'l1',
    jk02Label: 'LB / L1',
    ps2Role: 'L1 · Magic Shortcuts',
    x: 11.0,
    y: 11.5,
    w: 11.0,
    h: 9.0,
    shape: 'pill',
    gamepadBtnIndex: 4,
  },
  {
    id: 'lstick',
    jk02Label: 'Left Stick (L3)',
    ps2Role: 'Left Analog · Gerak Sora',
    x: 11.2,
    y: 31.8,
    w: 9.2,
    h: 22.0,
    shape: 'circle',
    gamepadBtnIndex: 10,
  },
  {
    id: 'dpad',
    jk02Label: 'D-Pad',
    ps2Role: 'Command Menu (Attack / Magic / Forms)',
    x: 12.6,
    y: 59.5,
    w: 9.4,
    h: 22.5,
    shape: 'circle',
    gamepadBtnIndex: 12,
  },
  {
    id: 'share',
    jk02Label: 'Turbo / Capture',
    ps2Role: 'Quick Snapshot / Macro',
    x: 11.2,
    y: 80.5,
    w: 5.0,
    h: 12.0,
    shape: 'circle',
  },
  {
    id: 'select',
    jk02Label: 'View / Select',
    ps2Role: 'SELECT · First-Person Camera',
    x: 15.2,
    y: 74.5,
    w: 4.8,
    h: 11.5,
    shape: 'circle',
    gamepadBtnIndex: 8,
  },
  {
    id: 'r1',
    jk02Label: 'RB / R1',
    ps2Role: 'R1 · Lock-On Target',
    x: 89.0,
    y: 11.5,
    w: 11.0,
    h: 9.0,
    shape: 'pill',
    gamepadBtnIndex: 5,
  },
  {
    id: 'y',
    jk02Label: 'Y (Atas)',
    ps2Role: '△ Reaction Command / Fira',
    x: 88.2,
    y: 23.0,
    w: 5.0,
    h: 12.0,
    shape: 'circle',
    gamepadBtnIndex: 3,
  },
  {
    id: 'x',
    jk02Label: 'X (Kiri)',
    ps2Role: '□ Guard / Dodge Roll / Blizzara',
    x: 84.4,
    y: 31.8,
    w: 5.0,
    h: 12.0,
    shape: 'circle',
    gamepadBtnIndex: 2,
  },
  {
    id: 'b',
    jk02Label: 'B (Kanan)',
    ps2Role: '○ Lompat / Reflera',
    x: 92.2,
    y: 31.8,
    w: 5.0,
    h: 12.0,
    shape: 'circle',
    gamepadBtnIndex: 1,
  },
  {
    id: 'a',
    jk02Label: 'A (Bawah)',
    ps2Role: '✕ Serang / Confirm / Thundara',
    x: 88.2,
    y: 41.2,
    w: 5.0,
    h: 12.0,
    shape: 'circle',
    gamepadBtnIndex: 0,
  },
  {
    id: 'rstick',
    jk02Label: 'Right Stick (R3)',
    ps2Role: 'Right Analog · Putar Kamera',
    x: 87.3,
    y: 59.5,
    w: 9.8,
    h: 23.0,
    shape: 'circle',
    gamepadBtnIndex: 11,
  },
  {
    id: 'start',
    jk02Label: 'Menu / Start',
    ps2Role: 'START · Pause / In-Game Settings',
    x: 85.0,
    y: 74.8,
    w: 4.8,
    h: 11.5,
    shape: 'circle',
    gamepadBtnIndex: 9,
  },
  {
    id: 'home',
    jk02Label: 'Crown / Home',
    ps2Role: 'In-Game Menu Overlay',
    x: 89.2,
    y: 80.5,
    w: 5.0,
    h: 12.0,
    shape: 'circle',
    gamepadBtnIndex: 16,
  },
];
