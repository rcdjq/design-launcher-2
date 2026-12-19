export const FINAL_MIX_ASSETS = {
  appIcon: '/src/assets/images/final_mix_app_icon_1797615738597.jpg',
  heroCharacter: '/assets/aistudio/1797614087188_d36433f6.jpg',
  landscapeBackdrop: '/src/assets/images/final_mix_landscape_backdrop_1797616979332.jpg',
  twilightLandscapeBackdrop: '/src/assets/images/final_mix_twilight_landscape_backdrop_1797617767463.jpg',
};

export interface VerifiedPlaySettings {
  virtualPadEnabled: boolean;
  virtualPadOpacity: number;
  externalControllerDevice: string;
  controllerMappingProfile: 'standard-ps2' | 'custom-port-1';
  resolutionScale: 1 | 2 | 3;
  rendererBackend: 'vulkan' | 'opengl';
  aspectRatio: '4:3' | '16:9';
  frameLimiter: boolean;
  resolutionBufferMode: 'standard' | 'double-buffer' | 'fast-ee';
  audioEnabled: boolean;
  audioSyncMode: 'balanced' | 'low-latency';
  launcherBgmEnabled: boolean;
  uiSfxEnabled: boolean;
}

export const DEFAULT_PLAY_SETTINGS: VerifiedPlaySettings = {
  virtualPadEnabled: true,
  virtualPadOpacity: 70,
  externalControllerDevice: 'JK02 Telescopic Gamepad (HID)',
  controllerMappingProfile: 'standard-ps2',
  resolutionScale: 2,
  rendererBackend: 'vulkan',
  aspectRatio: '4:3',
  frameLimiter: true,
  resolutionBufferMode: 'double-buffer',
  audioEnabled: true,
  audioSyncMode: 'balanced',
  launcherBgmEnabled: true,
  uiSfxEnabled: true,
};

export const FINAL_MIX_COLORS = [
  {
    token: 'bgCanvasDeep',
    androidName: 'fm_midnight_abyss',
    hex: '#03060F',
    role: 'Primary background base & scrim bottom',
    share: '60% Canvas',
  },
  {
    token: 'bgMidnight',
    androidName: 'fm_midnight_blue',
    hex: '#060A18',
    role: 'Launcher sky canvas & Android windowBackground',
    share: '60% Canvas',
  },
  {
    token: 'surfaceNavy',
    androidName: 'fm_surface_navy',
    hex: '#0B1228',
    role: 'Settings cards, Game Info panel & dialog surface',
    share: '30% Surface',
  },
  {
    token: 'borderCelestial',
    androidName: 'fm_hairline_navy',
    hex: '#1B274D',
    role: '1dp subtle hairline card and list dividers',
    share: '30% Surface',
  },
  {
    token: 'accentPurple',
    androidName: 'fm_twilight_purple',
    hex: '#4E3A7E',
    role: 'Subtle atmospheric aura & secondary glow accent',
    share: 'Atmospheric',
  },
  {
    token: 'accentGold',
    androidName: 'fm_warm_gold',
    hex: '#E6B95C',
    role: 'Primary PLAY CTA, Crown & Keyhole emblem, active states',
    share: '10% Accent',
  },
  {
    token: 'textLight',
    androidName: 'fm_soft_white',
    hex: '#F4F6FC',
    role: 'Primary soft white light typography & icon ink',
    share: 'Foreground',
  },
];

export const FINAL_MIX_TYPOGRAPHY = [
  {
    role: 'App Title & Screen Headers',
    family: 'Cinzel',
    weight: '600 SemiBold / 700 Bold',
    androidSp: '20sp – 24sp',
    tracking: '+0.04em',
    usage: 'Tasteful Final Mix PS2 Player wordmark and About heading',
  },
  {
    role: 'Primary Button (PLAY)',
    family: 'Cinzel',
    weight: '700 Bold',
    androidSp: '18sp',
    tracking: '+0.12em',
    usage: 'Dominant primary launch CTA inside bottom thumb zone',
  },
  {
    role: 'Game Title & Section Headers',
    family: 'Plus Jakarta Sans',
    weight: '600 SemiBold',
    androidSp: '15sp – 16sp',
    tracking: '+0.01em',
    usage: 'Supported game title and Android preference category labels',
  },
  {
    role: 'Settings Rows & Body Copy',
    family: 'Plus Jakarta Sans',
    weight: '400 Regular / 500 Medium',
    androidSp: '14sp (Body) / 12sp (Caption)',
    tracking: '+0.01em',
    usage: 'Preference descriptions, summaries, and Play! attribution prose',
  },
  {
    role: 'Technical Specs & Coordinates',
    family: 'JetBrains Mono',
    weight: '500 Medium',
    androidSp: '11sp – 12sp',
    tracking: '0em (tabular-nums)',
    usage: 'Resolution multipliers, opacity %, dp/sp layout tokens',
  },
];

export const ANDROID_LAYOUT_SPECS = [
  {
    component: 'Activity Orientation & Insets',
    dimensions: 'screenOrientation="sensorLandscape" · windowInsets: displayCutout + systemBars',
    notes: 'Locks launcher to horizontal gaming posture with safe-area padding around left/right camera cutouts.',
  },
  {
    component: 'Top App Lockup (Landscape Bar)',
    dimensions: 'height: 44dp · paddingHorizontal: 20dp',
    notes: 'Compact single-row header keeping emblem (24dp) and title discreet above the two-column landscape stage.',
  },
  {
    component: 'Reserved Sora Hero Stage (Left Split)',
    dimensions: 'width: 0dp (layout_weight 0.48) · height: match_parent · margin: 12dp',
    notes: 'Dedicated transparent ImageView on the left half; keeps Sora completely unobstructed by buttons.',
  },
  {
    component: 'Horizontal Contrast Scrim',
    dimensions: 'width: 56% anchored end-to-end · height: match_parent',
    notes: 'Linear gradient from transparent (left) to #03060F (92% alpha right) ensuring >= 4.5:1 contrast behind controls.',
  },
  {
    component: 'Game Information Card (Right Split)',
    dimensions: 'width: 0dp (layout_weight 0.52) · padding: 12dp · cornerRadius: 14dp · border: 1dp #1B274D',
    notes: 'Displays supported game ("Kingdom Hearts Final Mix (PS2)") and active Play! graphics/control summary.',
  },
  {
    component: 'Primary PLAY CTA Button',
    dimensions: 'width: match_parent · height: 52dp · cornerRadius: 14dp · marginBottom: 10dp',
    notes: 'Dominant right-thumb CTA exceeding 48dp touch height for instant horizontal thumb reach.',
  },
  {
    component: 'Secondary Settings Button',
    dimensions: 'width: match_parent · height: 48dp · cornerRadius: 12dp',
    notes: 'Secondary navy surface with 1dp warm-gold hairline border (#E6B95C at 30% alpha).',
  },
  {
    component: 'Landscape Settings 2-Column Grid',
    dimensions: 'columns: 2 · rowMinHeight: 52dp · columnGap: 16dp',
    notes: 'Distributes VirtualPad, Bluetooth, Display, Audio, and Licenses evenly across horizontal screen width.',
  },
];
