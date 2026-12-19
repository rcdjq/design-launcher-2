import React, { useRef, useState } from 'react';
import {
  Check,
  Code,
  Copy,
  Crosshair,
  Download,
  Eye,
  Gamepad2,
  Image as ImageIcon,
  Layers,
  ShieldCheck,
  Smartphone,
  Sliders,
  Upload,
} from 'lucide-react';
import {
  ANDROID_LAYOUT_SPECS,
  FINAL_MIX_ASSETS,
  FINAL_MIX_COLORS,
  FINAL_MIX_TYPOGRAPHY,
} from '../../data/finalMixDesignSystem';
import { AndroidScreen } from './AndroidLauncherPrototype';
import { CrownKeyholeEmblem } from './CrownKeyholeEmblem';
import { GameplayControlsPanel } from './GameplayControlsPanel';
import { Jk02CalibrationView } from './Jk02CalibrationView';
import { Jk02CalibrationSettings } from '../../data/jk02Calibration';
import {
  GameplaySceneId,
  PadButtonConfig,
  PadButtonId,
  PadPresetId,
} from '../../data/virtualPadLayouts';
import { launcherAudio } from '../../utils/launcherAudio';

export type DeliverableSection =
  | 'launcher'
  | 'controls'
  | 'calibration'
  | 'settings'
  | 'about'
  | 'icon'
  | 'backgrounds'
  | 'specs';

interface DesignDeliverablesPanelProps {
  activeSection: DeliverableSection;
  onSelectSection: (section: DeliverableSection) => void;
  onFocusPhoneScreen: (screen: AndroidScreen) => void;
  soraImageUrl: string | null;
  onUploadSoraImage: (file: File) => void;
  onClearSoraImage: () => void;
  padPresetId: PadPresetId;
  onSelectPadPreset: (preset: PadPresetId) => void;
  padSceneId: GameplaySceneId;
  onSelectPadScene: (scene: GameplaySceneId) => void;
  padButtons: Record<PadButtonId, PadButtonConfig>;
  selectedPadButtonId: PadButtonId;
  onSelectPadButton: (id: PadButtonId) => void;
  onUpdatePadButton: (id: PadButtonId, patch: Partial<PadButtonConfig>) => void;
  onResetPadLayout: () => void;
  padEditMode: boolean;
  onTogglePadEditMode: (enabled: boolean) => void;
  showHudZones: boolean;
  onToggleShowHudZones: () => void;
  showThumbArcs: boolean;
  onToggleShowThumbArcs: () => void;
  showRightStick: boolean;
  onToggleShowRightStick: () => void;
  padOpacity: number;
  onPadOpacityChange: (value: number) => void;
  padScale: number;
  onPadScaleChange: (value: number) => void;
  jk02Calibration: Jk02CalibrationSettings;
  onUpdateJk02Calibration: <K extends keyof Jk02CalibrationSettings>(
    key: K,
    value: Jk02CalibrationSettings[K]
  ) => void;
  onResetJk02Calibration: () => void;
}

export const DesignDeliverablesPanel: React.FC<DesignDeliverablesPanelProps> = ({
  activeSection,
  onSelectSection,
  onFocusPhoneScreen,
  soraImageUrl,
  onUploadSoraImage,
  onClearSoraImage,
  padPresetId,
  onSelectPadPreset,
  padSceneId,
  onSelectPadScene,
  padButtons,
  selectedPadButtonId,
  onSelectPadButton,
  onUpdatePadButton,
  onResetPadLayout,
  padEditMode,
  onTogglePadEditMode,
  showHudZones,
  onToggleShowHudZones,
  showThumbArcs,
  onToggleShowThumbArcs,
  showRightStick,
  onToggleShowRightStick,
  padOpacity,
  onPadOpacityChange,
  padScale,
  onPadScaleChange,
  jk02Calibration,
  onUpdateJk02Calibration,
  onResetJk02Calibration,
}) => {
  const [copiedXml, setCopiedXml] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const downloadAsset = (href: string, filename: string) => {
    const a = document.createElement('a');
    a.href = href;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const downloadEmblemSvg = () => {
    const svg = `<svg width="512" height="512" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="64" height="64" rx="14" fill="#060A18"/>
  <defs>
    <linearGradient id="fmGoldGrad" x1="12" y1="8" x2="52" y2="58" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#F6DC97"/>
      <stop offset="50%" stop-color="#E6B95C"/>
      <stop offset="100%" stop-color="#B88024"/>
    </linearGradient>
  </defs>
  <circle cx="32" cy="34" r="28" stroke="url(#fmGoldGrad)" stroke-opacity="0.22" stroke-width="1"/>
  <path d="M17 24L13 13L23.5 18.5L32 8L40.5 18.5L51 13L47 24H17Z" stroke="url(#fmGoldGrad)" stroke-width="2.2" stroke-linejoin="round" fill="url(#fmGoldGrad)" fill-opacity="0.16"/>
  <circle cx="32" cy="7.5" r="1.8" fill="#F6DC97"/>
  <circle cx="13" cy="12" r="1.4" fill="#E6B95C"/>
  <circle cx="51" cy="12" r="1.4" fill="#E6B95C"/>
  <path d="M32 27C26.477 27 22 31.477 22 37C22 40.525 23.826 43.623 26.582 45.402L24.2 55.5H39.8L37.418 45.402C40.174 43.623 42 40.525 42 37C42 31.477 37.523 27 32 27Z" stroke="url(#fmGoldGrad)" stroke-width="2.4" stroke-linejoin="round" fill="#060A18"/>
  <path d="M32 31.5L33.35 35.65L37.5 37L33.35 38.35L32 42.5L30.65 38.35L26.5 37L30.65 35.65L32 31.5Z" fill="#F4F6FC"/>
</svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    downloadAsset(url, 'final_mix_crown_keyhole_emblem.svg');
    URL.revokeObjectURL(url);
  };

  const androidColorsXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="fm_midnight_abyss">#03060F</color>
    <color name="fm_midnight_blue">#060A18</color>
    <color name="fm_surface_navy">#0B1228</color>
    <color name="fm_hairline_navy">#1B274D</color>
    <color name="fm_twilight_purple">#4E3A7E</color>
    <color name="fm_warm_gold">#E6B95C</color>
    <color name="fm_warm_gold_pressed">#C99335</color>
    <color name="fm_soft_white">#F4F6FC</color>
    <color name="fm_celestial_muted">#A3B0D4</color>
</resources>`;

  const handleCopyXml = async () => {
    try {
      await navigator.clipboard.writeText(androidColorsXml);
      setCopiedXml(true);
      setTimeout(() => setCopiedXml(false), 1800);
    } catch {
      // ignore clipboard failures
    }
  };

  const deliverableTabs: { id: DeliverableSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'launcher', label: '1. Main Launcher', icon: Smartphone },
    { id: 'controls', label: '2. Gameplay Controls', icon: Gamepad2 },
    { id: 'calibration', label: '3. Kalibrasi JK02', icon: Crosshair },
    { id: 'settings', label: '4. Settings Screen', icon: Sliders },
    { id: 'about', label: '5. About & License', icon: ShieldCheck },
    { id: 'icon', label: '6. App Icon', icon: Layers },
    { id: 'backgrounds', label: '7. Backgrounds', icon: ImageIcon },
    { id: 'specs', label: '8. Android Specs', icon: Code },
  ];

  return (
    <div className="rounded-2xl bg-[#0B1228]/85 border border-[#1B274D] p-6 font-sans-kh text-[#F4F6FC] flex flex-col justify-between space-y-6">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/webp,image/jpeg"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onUploadSoraImage(f);
          e.target.value = '';
        }}
        className="hidden"
      />

      {/* Separated Deliverables Navigation */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1B274D]">
          <div>
            <p className="text-xs text-[#E6B95C] font-medium">
              Visual Design System & Deliverables
            </p>
            <h2 className="font-display-kh text-xl font-semibold text-[#F4F6FC] tracking-wide">
              Kingdom Hearts Final Mix Architecture
            </h2>
          </div>
          <div className="text-xs text-[#A3B0D4]">
            port by Rchdjq · Play! Engine UI
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#060A18] border border-[#1B274D]">
          {deliverableTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  launcherAudio.playSelect();
                  onSelectSection(tab.id);
                  if (tab.id === 'launcher' || tab.id === 'settings' || tab.id === 'about') {
                    onFocusPhoneScreen(tab.id);
                  } else if (tab.id === 'controls') {
                    onFocusPhoneScreen('gameplay');
                  }
                }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#E6B95C] text-[#03060F] font-semibold'
                    : 'text-[#A3B0D4] hover:text-[#F4F6FC] hover:bg-[#0B1228]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* =========================================================
            DELIVERABLE 1: MAIN LAUNCHER DESIGN
        ========================================================= */}
        {activeSection === 'launcher' && (
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display-kh text-lg font-semibold text-[#F4F6FC]">
                  Deliverable 1 — Main Launcher Screen (Landscape)
                </h3>
                <p className="text-sm text-[#A3B0D4] mt-1 leading-relaxed max-w-2xl">
                  Flat straight-on landscape Android layout featuring your Sora artwork standing on the celestial circle under the crescent moon—animated with subtle camera drift, pulsing platform glow, and rising starlight motes while keeping the right thumb zone unobstructed for PLAY and Settings.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onFocusPhoneScreen('launcher')}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#060A18] border border-[#E6B95C]/45 text-xs font-medium text-[#E6B95C] hover:bg-[#101936] whitespace-nowrap shrink-0 flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View on Phone</span>
              </button>
            </div>

            {/* Sora Hero Centerpiece Card */}
            <div className="rounded-xl bg-[#060A18] border border-[#1B274D] p-5 flex flex-col sm:flex-row items-center gap-5">
              <img
                src={soraImageUrl ?? FINAL_MIX_ASSETS.heroCharacter}
                alt="Sora standing on celestial ring under starry night sky"
                referrerPolicy="no-referrer"
                className="w-44 h-28 rounded-xl object-cover object-left border border-[#E6B95C]/30 shrink-0"
              />
              <div className="flex-1 space-y-2">
                <h4 className="text-sm font-semibold text-[#F4F6FC]">
                  Sora Centerpiece Scene (User-Supplied Artwork)
                </h4>
                <p className="text-xs text-[#A3B0D4] leading-relaxed">
                  Positioned cleanly on the left stage with gentle breathing drift, subtle celestial platform glow, and rising starlight sparks—leaving open starry sky behind the right-hand controls.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => downloadAsset(FINAL_MIX_ASSETS.heroCharacter, 'final_mix_sora_scene.jpg')}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#E6B95C] text-[#03060F] text-xs font-bold hover:bg-[#F0CA74] transition-colors flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Hero Art</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#0B1228] border border-[#1B274D] text-xs font-medium text-[#E6B95C] hover:border-[#E6B95C]/60 transition-colors flex items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{soraImageUrl ? 'Replace Custom Art' : 'Upload Custom Art'}</span>
                  </button>
                  {soraImageUrl && (
                    <button
                      type="button"
                      onClick={onClearSoraImage}
                      className="min-h-[40px] px-3 py-2 rounded-xl bg-[#0B1228] border border-[#1B274D] text-xs text-[#A3B0D4] hover:text-[#F4F6FC]"
                    >
                      Restore Default
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#060A18] border border-[#1B274D] p-4 space-y-1.5">
                <div className="text-xs font-semibold text-[#E6B95C]">Landscape Split Hierarchy</div>
                <p className="text-xs text-[#A3B0D4] leading-relaxed">
                  Left Stage (48%): License-safe Starlight Hero · Right Thumb Zone (52%): Supported Game card, Warm-gold PLAY CTA (52dp), Settings (46dp).
                </p>
              </div>
              <div className="rounded-xl bg-[#060A18] border border-[#1B274D] p-4 space-y-1.5">
                <div className="text-xs font-semibold text-[#E6B95C]">Separation of Artwork & UI</div>
                <p className="text-xs text-[#A3B0D4] leading-relaxed">
                  Interactive buttons never overlap bright artwork—a horizontal gradient scrim anchors text contrast above 4.5:1 while keeping left/right display cutouts unobstructed.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================
            DELIVERABLE 2: GAMEPLAY VIRTUALPAD CONTROLS
        ========================================================= */}
        {activeSection === 'controls' && (
          <GameplayControlsPanel
            presetId={padPresetId}
            onSelectPreset={onSelectPadPreset}
            sceneId={padSceneId}
            onSelectScene={onSelectPadScene}
            buttons={padButtons}
            selectedButtonId={selectedPadButtonId}
            onSelectButton={onSelectPadButton}
            onUpdateButton={onUpdatePadButton}
            onResetLayout={onResetPadLayout}
            editMode={padEditMode}
            onToggleEditMode={onTogglePadEditMode}
            showHudZones={showHudZones}
            onToggleShowHudZones={onToggleShowHudZones}
            showThumbArcs={showThumbArcs}
            onToggleShowThumbArcs={onToggleShowThumbArcs}
            showRightStick={showRightStick}
            onToggleShowRightStick={onToggleShowRightStick}
            opacity={padOpacity}
            onOpacityChange={onPadOpacityChange}
            scale={padScale}
            onScaleChange={onPadScaleChange}
            onFocusPhoneGameplay={() => onFocusPhoneScreen('gameplay')}
          />
        )}

        {/* =========================================================
            DELIVERABLE 3: JK02 GAMEPAD CALIBRATION STUDIO
        ========================================================= */}
        {activeSection === 'calibration' && (
          <div className="space-y-4">
            <div>
              <h3 className="font-display-kh text-lg font-semibold text-[#F4F6FC]">
                Kalibrasi Gamepad JK02 Telescopic
              </h3>
              <p className="text-sm text-[#A3B0D4] mt-1 leading-relaxed max-w-2xl">
                Sprite gamepad JK02 yang dipotong bersih dari file artifact tersimpan. Ketuk tombol pada gambar JK02 atau gerakkan kontroler Bluetooth/USB untuk melihat respons langsung serta mengatur deadzone analog.
              </p>
            </div>
            <Jk02CalibrationView
              calibration={jk02Calibration}
              onUpdateCalibration={onUpdateJk02Calibration}
              onResetCalibration={onResetJk02Calibration}
            />
          </div>
        )}

        {/* =========================================================
            DELIVERABLE 4: SETTINGS SCREEN DESIGN
        ========================================================= */}
        {activeSection === 'settings' && (
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display-kh text-lg font-semibold text-[#F4F6FC]">
                  Deliverable 3 — Settings Screen Design
                </h3>
                <p className="text-sm text-[#A3B0D4] mt-1 leading-relaxed max-w-2xl">
                  Structured around verified Play! Android engine preferences (`SettingsActivity` & `SharedPreferences`), keeping touchscreen, gamepad, display, audio, and license entries easy to scan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onFocusPhoneScreen('settings')}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#060A18] border border-[#E6B95C]/45 text-xs font-medium text-[#E6B95C] hover:bg-[#101936] whitespace-nowrap shrink-0 flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Inspect Settings</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#060A18] border border-[#1B274D] p-4 space-y-2">
                <div className="text-xs font-semibold text-[#E6B95C]">Verified Play! Controls</div>
                <ul className="text-xs text-[#A3B0D4] space-y-1.5 leading-relaxed">
                  <li>• Touchscreen VirtualPad visibility & opacity</li>
                  <li>• External Bluetooth / USB HID controller Port 1 mapping</li>
                  <li>• Internal resolution multiplier (1x / 2x / 3x), Vulkan/OpenGL backend, aspect ratio & frame limiter</li>
                  <li>• Audio output toggle & synchronization buffer mode</li>
                </ul>
              </div>
              <div className="rounded-xl bg-[#060A18] border border-dashed border-[#4E3A7E]/70 p-4 space-y-2">
                <div className="text-xs font-semibold text-[#A3B0D4]">
                  Future Possibilities (Explicitly Separated)
                </div>
                <ul className="text-xs text-[#A3B0D4] space-y-1.5 leading-relaxed">
                  <li>• Custom per-button VirtualPad visual skinning</li>
                  <li>• Bluetooth haptic intensity curves via native bridge</li>
                  <li>• Cloud save synchronization across Android devices</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================
            DELIVERABLE 3: ABOUT & LICENSE SCREEN
        ========================================================= */}
        {activeSection === 'about' && (
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display-kh text-lg font-semibold text-[#F4F6FC]">
                  Deliverable 4 — About & Open-Source License Screen
                </h3>
                <p className="text-sm text-[#A3B0D4] mt-1 leading-relaxed max-w-2xl">
                  Establishes clear legal boundaries, honors required open-source Play! emulator attribution, and separates Final Mix PS2 Player from official game trademarks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onFocusPhoneScreen('about')}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#060A18] border border-[#E6B95C]/45 text-xs font-medium text-[#E6B95C] hover:bg-[#101936] whitespace-nowrap shrink-0 flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Inspect About</span>
              </button>
            </div>

            <div className="rounded-xl bg-[#060A18] border border-[#1B274D] p-5 space-y-3 text-xs text-[#A3B0D4] leading-relaxed">
              <div>
                <span className="font-semibold text-[#F4F6FC]">Play! PS2 Emulator Attribution: </span>
                Copyright (c) Jean-Philip Desjardins (jpd002) and contributors. Open-source HLE PlayStation 2 emulator distributed under a permissive BSD-style license requiring retention of copyright and warranty disclaimers.
              </div>
              <div>
                <span className="font-semibold text-[#F4F6FC]">Asset & Game Disclaimer: </span>
                No PS2 BIOS, Kingdom Hearts Final Mix ISO files, or copyrighted Square Enix / Disney illustrations are packaged with the launcher.
              </div>
            </div>
          </div>
        )}

        {/* =========================================================
            DELIVERABLE 4: ORIGINAL APPLICATION ICON
        ========================================================= */}
        {activeSection === 'icon' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-display-kh text-lg font-semibold text-[#F4F6FC]">
                  Deliverable 5 — Original Application Icon
                </h3>
                <p className="text-sm text-[#A3B0D4] mt-1 leading-relaxed max-w-2xl">
                  Original warm-gold Crown and Keyhole Portal crest set against deep midnight blue and subtle twilight starlight—distinct from official Kingdom Hearts logos.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={downloadEmblemSvg}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#060A18] border border-[#1B274D] text-xs font-medium text-[#F4F6FC] hover:border-[#E6B95C]/60 flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 text-[#E6B95C]" />
                  <span>Vector SVG</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadAsset(FINAL_MIX_ASSETS.appIcon, 'final_mix_ps2_player_icon.jpg')}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#E6B95C] text-[#03060F] text-xs font-bold hover:bg-[#F0CA74] flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Icon</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* High-Res Raster Adaptive Icon */}
              <div className="rounded-xl bg-[#060A18] border border-[#1B274D] p-5 flex flex-col items-center justify-center space-y-3">
                <img
                  src={FINAL_MIX_ASSETS.appIcon}
                  alt="Final Mix PS2 Player Original Adaptive App Icon"
                  referrerPolicy="no-referrer"
                  className="w-44 h-44 rounded-[36px] object-cover border border-[#E6B95C]/30 shadow-2xl"
                />
                <div className="text-xs text-[#A3B0D4]">
                  Generated Adaptive Master (512×512 / xxxhdpi)
                </div>
              </div>

              {/* Adaptive Mask Previews + Vector Foreground */}
              <div className="rounded-xl bg-[#060A18] border border-[#1B274D] p-5 flex flex-col justify-between space-y-4">
                <div className="text-xs font-semibold text-[#E6B95C]">
                  Android Adaptive Mask & Vector Foreground
                </div>
                <div className="flex items-center justify-around py-2">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 rounded-full overflow-hidden border border-[#1B274D] bg-[#060A18]">
                      <img
                        src={FINAL_MIX_ASSETS.appIcon}
                        alt="Circle launcher mask"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-[11px] font-mono-kh text-[#A3B0D4]">Circle</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 rounded-[18px] overflow-hidden border border-[#1B274D] bg-[#060A18]">
                      <img
                        src={FINAL_MIX_ASSETS.appIcon}
                        alt="Squircle launcher mask"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-[11px] font-mono-kh text-[#A3B0D4]">Squircle</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 rounded-2xl border border-[#E6B95C]/30 bg-[#0B1228] flex items-center justify-center">
                      <CrownKeyholeEmblem size={44} />
                    </div>
                    <span className="text-[11px] font-mono-kh text-[#A3B0D4]">SVG Layer</span>
                  </div>
                </div>
                <p className="text-xs text-[#A3B0D4] leading-relaxed">
                  Keep the crown and keyhole center within the inner <span className="font-mono-kh text-[#F4F6FC]">66dp</span> safe zone of the <span className="font-mono-kh text-[#F4F6FC]">108dp</span> adaptive canvas so circular and squircle launcher masks never clip tips.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================
            DELIVERABLE 5: SUPPORTING BACKGROUND ASSETS
        ========================================================= */}
        {activeSection === 'backgrounds' && (
          <div className="space-y-5">
            <div>
              <h3 className="font-display-kh text-lg font-semibold text-[#F4F6FC]">
                Deliverable 6 — Supporting Background Assets (Landscape Only)
              </h3>
              <p className="text-sm text-[#A3B0D4] mt-1 leading-relaxed max-w-2xl">
                Strictly 16:9 widescreen celestial backdrops tailored for landscape Android proportions—matching the Launcher, Settings, and About screens with zero portrait crops.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl bg-[#060A18] border border-[#1B274D] p-4 space-y-3">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#1B274D]">
                  <img
                    src={FINAL_MIX_ASSETS.landscapeBackdrop}
                    alt="Starlit Celestial Horizon Landscape Background"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-[#F4F6FC]">Starlit Celestial Horizon (16:9)</div>
                    <div className="text-xs text-[#A3B0D4]">Main Launcher · Heart constellation & golden stardust</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadAsset(FINAL_MIX_ASSETS.landscapeBackdrop, 'final_mix_landscape_backdrop.jpg')}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#E6B95C] text-[#03060F] text-xs font-bold hover:bg-[#F0CA74] flex items-center gap-1.5 shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Save 16:9</span>
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-[#060A18] border border-[#1B274D] p-4 space-y-3">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#1B274D]">
                  <img
                    src={FINAL_MIX_ASSETS.twilightLandscapeBackdrop}
                    alt="Twilight Sanctuary Landscape Settings Background"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-[#F4F6FC]">Twilight Sanctuary Mist (16:9)</div>
                    <div className="text-xs text-[#A3B0D4]">Settings & About · Calm high-legibility landscape sky</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadAsset(FINAL_MIX_ASSETS.twilightLandscapeBackdrop, 'final_mix_twilight_landscape_backdrop.jpg')}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0B1228] border border-[#1B274D] text-xs text-[#E6B95C] hover:border-[#E6B95C]/60 flex items-center gap-1.5 shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Save 16:9</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================
            DELIVERABLE 6: ANDROID IMPLEMENTATION SPECIFICATIONS
        ========================================================= */}
        {activeSection === 'specs' && (
          <div className="space-y-5">
            <div>
              <h3 className="font-display-kh text-lg font-semibold text-[#F4F6FC]">
                Deliverable 7 — Android Implementation Specifications
              </h3>
              <p className="text-sm text-[#A3B0D4] mt-1 leading-relaxed">
                Color tokens, typographic scale, and dp/sp spacing definitions ready for Jetpack Compose or Android XML layouts.
              </p>
            </div>

            {/* Color Tokens */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#E6B95C]">Palette Tokens (colors.xml)</span>
                <button
                  type="button"
                  onClick={handleCopyXml}
                  className="flex items-center gap-1.5 text-xs text-[#A3B0D4] hover:text-[#F4F6FC]"
                >
                  {copiedXml ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedXml ? 'Copied colors.xml' : 'Copy colors.xml'}</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FINAL_MIX_COLORS.map((c) => (
                  <div
                    key={c.token}
                    className="rounded-xl bg-[#060A18] border border-[#1B274D] p-3 flex items-center gap-3"
                  >
                    <span
                      className="w-9 h-9 rounded-lg border border-white/15 shrink-0"
                      style={{ backgroundColor: c.hex }}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono-kh text-[#F4F6FC] font-medium">{c.hex}</span>
                        <span className="text-[#A3B0D4]">·</span>
                        <span className="text-[#E6B95C] truncate">{c.share}</span>
                      </div>
                      <div className="text-[11px] text-[#A3B0D4] truncate">{c.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography Scale */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#E6B95C]">Typography Scale</div>
              <div className="rounded-xl bg-[#060A18] border border-[#1B274D] divide-y divide-[#1B274D]">
                {FINAL_MIX_TYPOGRAPHY.map((t) => (
                  <div key={t.role} className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <div className="text-xs font-semibold text-[#F4F6FC]">{t.role}</div>
                      <div className="text-[11px] text-[#A3B0D4]">{t.usage}</div>
                    </div>
                    <div className="text-[11px] font-mono-kh text-[#E6B95C] shrink-0">
                      {t.family} · {t.androidSp}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Layout & Spacing Metrics */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#E6B95C]">Android dp / Inset Constraints</div>
              <div className="rounded-xl bg-[#060A18] border border-[#1B274D] divide-y divide-[#1B274D]">
                {ANDROID_LAYOUT_SPECS.map((spec) => (
                  <div key={spec.component} className="px-4 py-3 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#F4F6FC]">{spec.component}</span>
                      <span className="text-[11px] font-mono-kh text-[#E6B95C]">{spec.dimensions}</span>
                    </div>
                    <p className="text-[11px] text-[#A3B0D4] leading-relaxed">{spec.notes}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
