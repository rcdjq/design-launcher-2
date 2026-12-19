import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Gamepad2,
  Info,
  Monitor,
  Play,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sliders,
  Sparkles,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  FINAL_MIX_ASSETS,
  VerifiedPlaySettings,
} from '../../data/finalMixDesignSystem';
import { Jk02CalibrationSettings } from '../../data/jk02Calibration';
import { CrownKeyholeEmblem } from './CrownKeyholeEmblem';
import { GameplayControllerOverlay } from './GameplayControllerOverlay';
import { InGameSettingsModal, InGameSettingsTab } from './InGameSettingsModal';
import {
  GameplaySceneId,
  PadButtonConfig,
  PadButtonId,
  PadPresetId,
} from '../../data/virtualPadLayouts';
import { launcherAudio } from '../../utils/launcherAudio';

export type AndroidScreen = 'launcher' | 'settings' | 'about' | 'gameplay';

interface AndroidLauncherPrototypeProps {
  screen: AndroidScreen;
  onScreenChange: (screen: AndroidScreen) => void;
  settings: VerifiedPlaySettings;
  onUpdateSettings: <K extends keyof VerifiedPlaySettings>(
    key: K,
    value: VerifiedPlaySettings[K]
  ) => void;
  onResetSettings: () => void;
  soraImageUrl: string | null;
  onUploadSoraImage: (file: File) => void;
  onClearSoraImage: () => void;
  padPresetId: PadPresetId;
  onSelectPadPreset: (preset: PadPresetId) => void;
  padScene: GameplaySceneId;
  onPadSceneChange: (scene: GameplaySceneId) => void;
  padButtons: Record<PadButtonId, PadButtonConfig>;
  onMovePadButton: (id: PadButtonId, x: number, y: number) => void;
  selectedPadButtonId: PadButtonId;
  onSelectPadButton: (id: PadButtonId) => void;
  padEditMode: boolean;
  onTogglePadEditMode: (enabled: boolean) => void;
  onResetPadLayout: () => void;
  showHudZones: boolean;
  onToggleShowHudZones: () => void;
  showThumbArcs: boolean;
  showRightStick: boolean;
  onToggleShowRightStick: () => void;
  padScale: number;
  onPadScaleChange: (value: number) => void;
  inGameSettingsOpen: boolean;
  inGameSettingsTab: InGameSettingsTab;
  onSetInGameSettingsOpen: (open: boolean, tab?: InGameSettingsTab) => void;
  jk02Calibration: Jk02CalibrationSettings;
  onUpdateJk02Calibration: <K extends keyof Jk02CalibrationSettings>(
    key: K,
    value: Jk02CalibrationSettings[K]
  ) => void;
  onResetJk02Calibration: () => void;
  bgmActive: boolean;
  onToggleLauncherBgm: () => void;
}

export const AndroidLauncherPrototype: React.FC<AndroidLauncherPrototypeProps> = ({
  screen,
  onScreenChange,
  settings,
  onUpdateSettings,
  onResetSettings,
  soraImageUrl,
  onUploadSoraImage,
  onClearSoraImage,
  padPresetId,
  onSelectPadPreset,
  padScene,
  onPadSceneChange,
  padButtons,
  onMovePadButton,
  selectedPadButtonId,
  onSelectPadButton,
  padEditMode,
  onTogglePadEditMode,
  onResetPadLayout,
  showHudZones,
  onToggleShowHudZones,
  showThumbArcs,
  showRightStick,
  onToggleShowRightStick,
  padScale,
  onPadScaleChange,
  inGameSettingsOpen,
  inGameSettingsTab,
  onSetInGameSettingsOpen,
  jk02Calibration,
  onUpdateJk02Calibration,
  onResetJk02Calibration,
  bgmActive,
  onToggleLauncherBgm,
}) => {
  const [launchSheetOpen, setLaunchSheetOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadSoraImage(file);
    }
    e.target.value = '';
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Hidden input for optional custom character artwork */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/webp,image/jpeg"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Android Screen Switcher */}
      <div className="w-full max-w-[840px] flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0B1228] border border-[#1B274D]">
          {(
            [
              { id: 'launcher', label: '1. Main Launcher' },
              { id: 'gameplay', label: '2. Gameplay Pad' },
              { id: 'settings', label: '3. Settings' },
              { id: 'about', label: '4. About & License' },
            ] as const
          ).map((tab) => {
            const active = screen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  launcherAudio.playSelect();
                  setLaunchSheetOpen(false);
                  onSetInGameSettingsOpen(false);
                  onScreenChange(tab.id);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#E6B95C] text-[#03060F] font-semibold'
                    : 'text-[#A3B0D4] hover:text-[#F4F6FC]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-mono-kh text-[#A3B0D4]">
          19.5:9 Flat Landscape Android Frame
        </span>
      </div>

      {/* Flat Straight-On Landscape Android Smartphone Frame */}
      <div className="w-full max-w-[840px] flex justify-center">
        <div className="relative w-full aspect-[19.5/9] min-h-[360px] rounded-[38px] bg-[#03060F] p-2.5 border-[3px] border-[#1D284D] shadow-[0_28px_70px_rgba(0,0,0,0.88)]">
          {/* Left Bezel Camera Pill (Horizontal Landscape Orientation) */}
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 z-40 w-3.5 h-20 rounded-full bg-[#03060F] border border-[#1B274D]/80 flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-[#18234A]" />
          </div>

          {/* Android Landscape Viewport Canvas */}
          <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-[#060A18] flex flex-col font-sans-kh text-[#F4F6FC]">
            {/* Simulated Android Landscape Status Strip */}
            <div className="relative z-30 h-6 pl-8 pr-5 pt-1 flex items-center justify-between text-[10px] font-mono-kh text-[#A3B0D4]/90 shrink-0 bg-[#03060F]/85">
              <span>9:41 · Landscape</span>
              <span className="text-[10px] tracking-wide text-[#E6B95C]/85">
                {screen === 'gameplay'
                  ? `VirtualPad · ${settings.virtualPadOpacity}% Opacity`
                  : 'Design-Review Simulation'}
              </span>
            </div>

            {/* =========================================================
                SCREEN 1: LANDSCAPE MAIN LAUNCHER SCREEN
            ========================================================= */}
            {screen === 'launcher' && (
              <div className="relative flex-1 flex flex-col overflow-hidden">
                {/* Full-Bleed Animated Sora Scene (Default) or Celestial Sky (Custom Upload) */}
                {!soraImageUrl ? (
                  <img
                    src={FINAL_MIX_ASSETS.heroCharacter}
                    alt="Sora standing on celestial platform under starry night sky"
                    referrerPolicy="no-referrer"
                    className="animate-hero-drift absolute inset-0 w-full h-full object-cover object-[22%_center] pointer-events-none select-none"
                  />
                ) : (
                  <img
                    src={FINAL_MIX_ASSETS.landscapeBackdrop}
                    alt="Celestial Midnight Sky Landscape Backdrop"
                    referrerPolicy="no-referrer"
                    className="animate-hero-drift absolute inset-0 w-full h-full object-cover opacity-90 pointer-events-none select-none"
                  />
                )}

                {/* Subtle Pulsing Aura Beneath Celestial Platform */}
                <div
                  className="animate-aura-pulse absolute bottom-[-8%] left-[4%] w-[44%] h-[42%] rounded-full bg-[radial-gradient(circle,rgba(230,185,92,0.22)_0%,rgba(110,165,255,0.16)_45%,transparent_75%)] blur-xl pointer-events-none"
                />

                {/* Smooth Horizontal Scrim Keeping Sora Clear Left & Controls Legible Right */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#03060F]/15 via-[#060A18]/45 to-[#03060F]/92 pointer-events-none" />

                {/* Subtle Animated Starlight Motes & Rising Sparks */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <span className="animate-star-float absolute top-[16%] left-[12%] w-1 h-1 rounded-full bg-[#F4F6FC]" />
                  <span
                    className="animate-star-float absolute top-[26%] left-[46%] w-1.5 h-1.5 rounded-full bg-[#E6B95C]/85"
                    style={{ animationDelay: '1.2s' }}
                  />
                  <span
                    className="animate-star-float absolute top-[18%] right-[22%] w-1 h-1 rounded-full bg-[#F4F6FC]/85"
                    style={{ animationDelay: '2.4s' }}
                  />
                  <span
                    className="animate-mote-rise absolute bottom-[18%] left-[16%] w-1.5 h-1.5 rounded-full bg-[#E6B95C]/80"
                    style={{ animationDelay: '0.4s' }}
                  />
                  <span
                    className="animate-mote-rise absolute bottom-[14%] left-[25%] w-1 h-1 rounded-full bg-[#F4F6FC]/85"
                    style={{ animationDelay: '2.1s' }}
                  />
                  <span
                    className="animate-mote-rise absolute bottom-[20%] left-[33%] w-1 h-1 rounded-full bg-[#E6B95C]/75"
                    style={{ animationDelay: '3.7s' }}
                  />
                  <span
                    className="animate-mote-rise absolute bottom-[24%] left-[21%] w-1.5 h-1.5 rounded-full bg-[#A8D1FF]/80"
                    style={{ animationDelay: '4.9s' }}
                  />
                </div>

                {/* Top App Title & Original Emblem (Safe Left Inset) */}
                <div className="relative z-20 pl-8 pr-5 pt-1 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CrownKeyholeEmblem size={26} className="shrink-0" />
                    <div className="font-display-kh text-sm font-semibold tracking-wider text-[#F4F6FC] truncate drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                      Kingdom Hearts Final Mix
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={onToggleLauncherBgm}
                      title={settings.launcherBgmEnabled ? 'Matikan musik latar launcher' : 'Putar musik latar launcher'}
                      className={`min-h-[36px] px-2.5 flex items-center gap-1.5 rounded-xl border text-[11px] font-medium transition-colors whitespace-nowrap ${
                        settings.launcherBgmEnabled
                          ? 'bg-[#0B1228]/85 border-[#E6B95C]/50 text-[#E6B95C]'
                          : 'bg-[#0B1228]/75 border-[#1B274D] text-[#A3B0D4]'
                      }`}
                    >
                      {settings.launcherBgmEnabled ? (
                        <Volume2 className="w-3.5 h-3.5" />
                      ) : (
                        <VolumeX className="w-3.5 h-3.5" />
                      )}
                      <span>{settings.launcherBgmEnabled ? (bgmActive ? 'BGM On' : 'BGM') : 'Muted'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        launcherAudio.playSelect();
                        fileInputRef.current?.click();
                      }}
                      title="Load custom hero artwork"
                      className="min-h-[36px] px-3 flex items-center gap-1.5 rounded-xl bg-[#0B1228]/80 border border-[#1B274D] text-[11px] font-medium text-[#E6B95C] hover:border-[#E6B95C]/60 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{soraImageUrl ? 'Replace Hero' : 'Swap Hero'}</span>
                    </button>
                  </div>
                </div>

                {/* Landscape 2-Column Stage: Left Sora Artwork | Right Controls */}
                <div className="relative z-10 flex-1 grid grid-cols-12 gap-4 pl-8 pr-6 pb-4 pt-2 min-h-0 items-center">
                  {/* Left Half: Clear Hero Stage + Bottom-Left Port Attribution & Disclaimer */}
                  <div className="relative col-span-6 h-full flex items-center justify-center min-h-0">
                    {soraImageUrl && (
                      <div className="relative w-full h-full flex items-center justify-center">
                        <img
                          src={soraImageUrl}
                          alt="Custom Sora Hero Artwork"
                          referrerPolicy="no-referrer"
                          className="animate-star-float max-h-full max-w-full object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.9)]"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            launcherAudio.playBack();
                            onClearSoraImage();
                          }}
                          className="absolute top-1 right-1 min-w-[32px] min-h-[32px] rounded-full bg-[#03060F]/80 border border-[#1B274D] flex items-center justify-center text-[#A3B0D4] hover:text-[#F4F6FC]"
                          title="Restore Sora artwork"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {/* Bottom-Left Port Credit & Short Disclaimer */}
                    <div className="absolute bottom-0 left-0 max-w-[260px] rounded-xl bg-[#03060F]/68 backdrop-blur-[2px] px-2.5 py-1.5 pointer-events-none">
                      <div className="text-[11px] font-semibold text-[#E6B95C] tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
                        port by Rchdjq
                      </div>
                      <p className="text-[9.5px] leading-snug text-[#F4F6FC]/78 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
                        Fan companion UI · Tidak menyertakan ISO atau BIOS PS2.
                      </p>
                    </div>
                  </div>

                  {/* Right Half: Natural Right-Thumb Controls */}
                  <div className="col-span-6 flex flex-col justify-center space-y-2.5 max-w-[340px] w-full ml-auto">
                    {/* Game Information Section */}
                    <div className="rounded-2xl bg-[#0B1228]/92 border border-[#1B274D] px-4 py-3">
                      <div className="flex items-center gap-1.5 text-[11px] text-[#A3B0D4]">
                        <span>Supported Game</span>
                        <span aria-hidden="true">·</span>
                        <span>PS2</span>
                        <span aria-hidden="true">·</span>
                        <span>Play! Engine</span>
                      </div>
                      <div className="mt-0.5 text-[15px] font-semibold text-[#F4F6FC] tracking-tight">
                        Kingdom Hearts Final Mix
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[11px] font-mono-kh text-[#A3B0D4]">
                        <span>
                          {settings.resolutionScale}x {settings.rendererBackend.toUpperCase()} · {settings.aspectRatio}
                        </span>
                        <span>{settings.virtualPadEnabled ? 'VirtualPad' : 'Gamepad'}</span>
                      </div>
                    </div>

                    {/* Prominent PLAY CTA (52dp+) */}
                    <button
                      type="button"
                      onClick={() => {
                        launcherAudio.playConfirm();
                        setLaunchSheetOpen(true);
                      }}
                      className="w-full min-h-[52px] rounded-2xl bg-gradient-to-b from-[#F0CA74] to-[#C99335] text-[#03060F] font-display-kh text-base font-bold tracking-[0.14em] shadow-[0_8px_28px_rgba(230,185,92,0.34)] active:scale-[0.98] transition-transform flex items-center justify-center gap-2.5"
                    >
                      <Play className="w-4 h-4 fill-[#03060F]" />
                      <span>PLAY</span>
                    </button>

                    {/* Secondary Settings Button (46dp+) */}
                    <button
                      type="button"
                      onClick={() => {
                        launcherAudio.playSelect();
                        onScreenChange('settings');
                      }}
                      className="w-full min-h-[46px] rounded-xl bg-[#0B1228]/95 border border-[#E6B95C]/30 text-[#F4F6FC] text-xs font-medium hover:border-[#E6B95C]/65 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                    >
                      <Settings className="w-4 h-4 text-[#E6B95C]" />
                      <span>Settings</span>
                    </button>
                  </div>
                </div>

                {/* Simulated Launch Handoff Modal inside Landscape Frame */}
                {launchSheetOpen && (
                  <div className="absolute inset-0 z-40 bg-black/75 backdrop-blur-sm flex items-center justify-center p-6">
                    <div className="w-full max-w-[460px] rounded-2xl bg-[#0B1228] border border-[#E6B95C]/45 p-4 space-y-3 shadow-2xl">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] font-mono-kh text-[#E6B95C]">
                            Design-Review Simulation
                          </p>
                          <h3 className="font-display-kh text-sm font-semibold text-[#F4F6FC]">
                            Native Play! Launch Handoff Preview
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => setLaunchSheetOpen(false)}
                          className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl text-[#A3B0D4] hover:text-[#F4F6FC]"
                          aria-label="Close launch preview"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#A3B0D4] leading-relaxed">
                        On Android, tapping <strong className="text-[#F4F6FC]">PLAY</strong> launches the user-supplied <span className="text-[#F4F6FC]">Kingdom Hearts Final Mix (PS2)</span> ISO inside the native <strong className="text-[#F4F6FC]">Play!</strong> emulator surface using these preferences:
                      </p>
                      <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#060A18] border border-[#1B274D] p-2.5 text-[11px] font-mono-kh text-[#A3B0D4]">
                        <div>
                          Resolution: <span className="text-[#F4F6FC]">{settings.resolutionScale}x {settings.rendererBackend.toUpperCase()}</span>
                        </div>
                        <div>
                          Aspect: <span className="text-[#F4F6FC]">{settings.aspectRatio}</span>
                        </div>
                        <div>
                          Input: <span className="text-[#F4F6FC]">{settings.virtualPadEnabled ? `VirtualPad (${settings.virtualPadOpacity}%)` : 'Gamepad'}</span>
                        </div>
                        <div>
                          Audio: <span className="text-[#F4F6FC]">{settings.audioEnabled ? settings.audioSyncMode : 'Muted'}</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            launcherAudio.playConfirm();
                            setLaunchSheetOpen(false);
                            onScreenChange('gameplay');
                          }}
                          className="w-full min-h-[42px] rounded-xl bg-[#E6B95C] text-[#03060F] text-xs font-bold tracking-wide"
                        >
                          Mulai Gameplay Pad
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            launcherAudio.playBack();
                            setLaunchSheetOpen(false);
                          }}
                          className="w-full min-h-[42px] rounded-xl bg-[#060A18] border border-[#1B274D] text-[#F4F6FC] text-xs font-medium"
                        >
                          Tutup
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* =========================================================
                SCREEN 2: LANDSCAPE SETTINGS SCREEN
            ========================================================= */}
            {screen === 'settings' && (
              <div className="relative flex-1 flex flex-col overflow-hidden">
                <img
                  src={FINAL_MIX_ASSETS.twilightLandscapeBackdrop}
                  alt="Twilight Sanctuary Landscape Settings Backdrop"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 pointer-events-none select-none"
                />
                <div className="absolute inset-0 bg-[#060A18]/70 pointer-events-none" />

                {/* Compact Landscape Top App Bar */}
                <div className="relative z-20 h-11 pl-7 pr-4 border-b border-[#1B274D] bg-[#060A18]/85 backdrop-blur-md flex items-center justify-between shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      launcherAudio.playBack();
                      onScreenChange('launcher');
                    }}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#F4F6FC] hover:bg-[#0B1228]"
                    aria-label="Back to Launcher"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <h2 className="font-display-kh text-sm font-semibold tracking-wider text-[#F4F6FC]">
                    Settings
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      launcherAudio.playBack();
                      onResetSettings();
                    }}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#A3B0D4] hover:text-[#E6B95C]"
                    title="Reset to defaults"
                    aria-label="Reset settings"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                {/* 2-Column Landscape Scrollable Settings Grid */}
                <div className="relative z-10 flex-1 overflow-y-auto pl-8 pr-5 py-3 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  {/* Column 1: Touchscreen + Bluetooth Gamepad + Future */}
                  <div className="space-y-3.5">
                    <section className="space-y-1">
                      <div className="flex items-center gap-2 px-1 text-[11px] font-semibold text-[#E6B95C]">
                        <Sliders className="w-3.5 h-3.5" />
                        <span>Touchscreen Controls (VirtualPad)</span>
                      </div>
                      <div className="rounded-xl bg-[#0B1228]/90 border border-[#1B274D] divide-y divide-[#1B274D]">
                        <label className="min-h-[48px] px-3.5 py-2 flex items-center justify-between gap-2 cursor-pointer">
                          <div>
                            <div className="text-xs font-medium text-[#F4F6FC]">On-Screen Virtual Pad</div>
                            <div className="text-[11px] text-[#A3B0D4]">Play! touch overlay</div>
                          </div>
                          <input
                            type="checkbox"
                            checked={settings.virtualPadEnabled}
                            onChange={(e) => onUpdateSettings('virtualPadEnabled', e.target.checked)}
                            className="w-4 h-4 accent-[#E6B95C] rounded cursor-pointer"
                          />
                        </label>
                        <div className="px-3.5 py-2 space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-medium text-[#F4F6FC]">Virtual Pad Opacity</span>
                            <span className="font-mono-kh text-[#E6B95C]">{settings.virtualPadOpacity}%</span>
                          </div>
                          <input
                            type="range"
                            min={20}
                            max={100}
                            step={5}
                            disabled={!settings.virtualPadEnabled}
                            value={settings.virtualPadOpacity}
                            onChange={(e) => onUpdateSettings('virtualPadOpacity', Number(e.target.value))}
                            className="w-full accent-[#E6B95C] cursor-pointer disabled:opacity-40"
                          />
                        </div>
                      </div>
                    </section>

                    <section className="space-y-1">
                      <div className="flex items-center gap-2 px-1 text-[11px] font-semibold text-[#E6B95C]">
                        <Gamepad2 className="w-3.5 h-3.5" />
                        <span>Bluetooth & External Gamepad</span>
                      </div>
                      <div className="rounded-xl bg-[#0B1228]/90 border border-[#1B274D] divide-y divide-[#1B274D]">
                        <div className="px-3.5 py-2 space-y-1">
                          <label className="text-[11px] font-medium text-[#A3B0D4] block">
                            Input Device (Android HID)
                          </label>
                          <select
                            value={settings.externalControllerDevice}
                            onChange={(e) => onUpdateSettings('externalControllerDevice', e.target.value)}
                            className="w-full min-h-[36px] rounded-lg bg-[#060A18] border border-[#1B274D] px-2.5 text-[11px] text-[#F4F6FC] focus:outline-none focus:border-[#E6B95C]"
                          >
                            <option value="JK02 Telescopic Gamepad (HID)">JK02 Telescopic Gamepad (HID)</option>
                            <option value="Bluetooth Gamepad (Port 1)">Bluetooth Gamepad (Port 1)</option>
                            <option value="USB / Telescopic Controller">USB / Telescopic Controller</option>
                            <option value="No External Controller">No External Controller</option>
                          </select>
                        </div>
                        <div className="min-h-[46px] px-3.5 py-2 flex items-center justify-between gap-2">
                          <div className="text-xs font-medium text-[#F4F6FC]">Port 1 Mapping</div>
                          <div className="flex bg-[#060A18] p-0.5 rounded-lg border border-[#1B274D] text-[10px]">
                            {(
                              [
                                { id: 'standard-ps2', label: 'Default' },
                                { id: 'custom-port-1', label: 'Custom' },
                              ] as const
                            ).map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => {
                                  launcherAudio.playSelect();
                                  onUpdateSettings('controllerMappingProfile', opt.id);
                                }}
                                className={`px-2 py-1 rounded-md font-medium ${
                                  settings.controllerMappingProfile === opt.id
                                    ? 'bg-[#E6B95C] text-[#03060F]'
                                    : 'text-[#A3B0D4]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            launcherAudio.playSelect();
                            onScreenChange('gameplay');
                            onSetInGameSettingsOpen(true, 'calibration');
                          }}
                          className="w-full min-h-[42px] px-3.5 py-2 flex items-center justify-between text-left hover:bg-[#101936] transition-colors"
                        >
                          <span className="text-xs font-medium text-[#E6B95C]">Kalibrasi Gamepad JK02</span>
                          <ChevronRight className="w-4 h-4 text-[#E6B95C]" />
                        </button>
                      </div>
                    </section>

                    {/* Future Possibilities */}
                    <section className="space-y-1">
                      <div className="flex items-center gap-1.5 px-1 text-[11px] font-medium text-[#A3B0D4]">
                        <Sparkles className="w-3 h-3 text-[#7C5CBF]" />
                        <span>Future Possibilities (Not in Play!)</span>
                      </div>
                      <div className="rounded-xl bg-[#0B1228]/45 border border-dashed border-[#4E3A7E]/60 px-3.5 py-2 space-y-1 opacity-80 text-[11px] text-[#A3B0D4]">
                        <div className="flex justify-between">
                          <span className="text-[#F4F6FC]">Custom Touch Button Skins</span>
                          <span className="font-mono-kh">Planned</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#F4F6FC]">Bluetooth Haptic Curves</span>
                          <span className="font-mono-kh">Planned</span>
                        </div>
                      </div>
                    </section>
                  </div>

                  {/* Column 2: Display + Audio + Emulator/About */}
                  <div className="space-y-3.5">
                    <section className="space-y-1">
                      <div className="flex items-center gap-2 px-1 text-[11px] font-semibold text-[#E6B95C]">
                        <Monitor className="w-3.5 h-3.5" />
                        <span>Display Settings</span>
                      </div>
                      <div className="rounded-xl bg-[#0B1228]/90 border border-[#1B274D] divide-y divide-[#1B274D]">
                        <div className="min-h-[44px] px-3.5 py-2 flex items-center justify-between gap-2">
                          <div className="text-xs font-medium text-[#F4F6FC]">Resolution Scale</div>
                          <div className="flex bg-[#060A18] p-0.5 rounded-lg border border-[#1B274D] text-[10px] font-mono-kh">
                            {([1, 2, 3] as const).map((scale) => (
                              <button
                                key={scale}
                                type="button"
                                onClick={() => {
                                  launcherAudio.playSelect();
                                  onUpdateSettings('resolutionScale', scale);
                                }}
                                className={`px-2 py-1 rounded-md font-semibold ${
                                  settings.resolutionScale === scale
                                    ? 'bg-[#E6B95C] text-[#03060F]'
                                    : 'text-[#A3B0D4]'
                                }`}
                              >
                                {scale}x
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="min-h-[44px] px-3.5 py-2 flex items-center justify-between gap-2">
                          <div className="text-xs font-medium text-[#F4F6FC]">Renderer API</div>
                          <div className="flex bg-[#060A18] p-0.5 rounded-lg border border-[#1B274D] text-[10px]">
                            {(
                              [
                                { id: 'vulkan', label: 'Vulkan' },
                                { id: 'opengl', label: 'OpenGL' },
                              ] as const
                            ).map((api) => (
                              <button
                                key={api.id}
                                type="button"
                                onClick={() => {
                                  launcherAudio.playSelect();
                                  onUpdateSettings('rendererBackend', api.id);
                                }}
                                className={`px-2 py-1 rounded-md font-medium ${
                                  settings.rendererBackend === api.id
                                    ? 'bg-[#E6B95C] text-[#03060F]'
                                    : 'text-[#A3B0D4]'
                                }`}
                              >
                                {api.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="min-h-[44px] px-3.5 py-2 flex items-center justify-between gap-2">
                          <div className="text-xs font-medium text-[#F4F6FC]">Resolution Buffer</div>
                          <div className="flex bg-[#060A18] p-0.5 rounded-lg border border-[#1B274D] text-[10px]">
                            {(
                              [
                                { id: 'standard', label: 'Std' },
                                { id: 'double-buffer', label: 'Double' },
                                { id: 'fast-ee', label: 'Fast' },
                              ] as const
                            ).map((buf) => (
                              <button
                                key={buf.id}
                                type="button"
                                onClick={() => {
                                  launcherAudio.playSelect();
                                  onUpdateSettings('resolutionBufferMode', buf.id);
                                }}
                                className={`px-2 py-1 rounded-md font-medium ${
                                  settings.resolutionBufferMode === buf.id
                                    ? 'bg-[#E6B95C] text-[#03060F]'
                                    : 'text-[#A3B0D4]'
                                }`}
                              >
                                {buf.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="min-h-[44px] px-3.5 py-2 flex items-center justify-between gap-2">
                          <div className="text-xs font-medium text-[#F4F6FC]">Aspect & Frame Limit</div>
                          <div className="flex items-center gap-2">
                            <div className="flex bg-[#060A18] p-0.5 rounded-lg border border-[#1B274D] text-[10px] font-mono-kh">
                              {(['4:3', '16:9'] as const).map((ratio) => (
                                <button
                                  key={ratio}
                                  type="button"
                                  onClick={() => {
                                    launcherAudio.playSelect();
                                    onUpdateSettings('aspectRatio', ratio);
                                  }}
                                  className={`px-2 py-1 rounded-md font-medium ${
                                    settings.aspectRatio === ratio
                                      ? 'bg-[#E6B95C] text-[#03060F]'
                                      : 'text-[#A3B0D4]'
                                  }`}
                                >
                                  {ratio}
                                </button>
                              ))}
                            </div>
                            <input
                              type="checkbox"
                              title="Frame Limiter"
                              checked={settings.frameLimiter}
                              onChange={(e) => {
                                launcherAudio.playToggle();
                                onUpdateSettings('frameLimiter', e.target.checked);
                              }}
                              className="w-4 h-4 accent-[#E6B95C] rounded cursor-pointer"
                            />
                          </div>
                        </div>
                      </div>
                    </section>

                    <section className="space-y-1">
                      <div className="flex items-center gap-2 px-1 text-[11px] font-semibold text-[#E6B95C]">
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Audio & Launcher Sound</span>
                      </div>
                      <div className="rounded-xl bg-[#0B1228]/90 border border-[#1B274D] divide-y divide-[#1B274D]">
                        <label className="min-h-[42px] px-3.5 py-2 flex items-center justify-between gap-2 cursor-pointer">
                          <span className="text-xs font-medium text-[#F4F6FC]">Musik Latar Launcher (BGM)</span>
                          <input
                            type="checkbox"
                            checked={settings.launcherBgmEnabled}
                            onChange={(e) => {
                              launcherAudio.playToggle();
                              onUpdateSettings('launcherBgmEnabled', e.target.checked);
                            }}
                            className="w-4 h-4 accent-[#E6B95C] rounded cursor-pointer"
                          />
                        </label>
                        <label className="min-h-[42px] px-3.5 py-2 flex items-center justify-between gap-2 cursor-pointer">
                          <span className="text-xs font-medium text-[#F4F6FC]">Efek Suara Menu (SFX)</span>
                          <input
                            type="checkbox"
                            checked={settings.uiSfxEnabled}
                            onChange={(e) => {
                              onUpdateSettings('uiSfxEnabled', e.target.checked);
                              if (e.target.checked) launcherAudio.playConfirm();
                            }}
                            className="w-4 h-4 accent-[#E6B95C] rounded cursor-pointer"
                          />
                        </label>
                        <label className="min-h-[42px] px-3.5 py-2 flex items-center justify-between gap-2 cursor-pointer">
                          <span className="text-xs font-medium text-[#F4F6FC]">Enable Audio Output</span>
                          <input
                            type="checkbox"
                            checked={settings.audioEnabled}
                            onChange={(e) => {
                              launcherAudio.playToggle();
                              onUpdateSettings('audioEnabled', e.target.checked);
                            }}
                            className="w-4 h-4 accent-[#E6B95C] rounded cursor-pointer"
                          />
                        </label>
                        <div className="min-h-[44px] px-3.5 py-2 flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#F4F6FC]">Sync Buffer</span>
                          <div className="flex bg-[#060A18] p-0.5 rounded-lg border border-[#1B274D] text-[10px]">
                            {(
                              [
                                { id: 'balanced', label: 'Balanced' },
                                { id: 'low-latency', label: 'Low Latency' },
                              ] as const
                            ).map((mode) => (
                              <button
                                key={mode.id}
                                type="button"
                                disabled={!settings.audioEnabled}
                                onClick={() => onUpdateSettings('audioSyncMode', mode.id)}
                                className={`px-2 py-1 rounded-md font-medium disabled:opacity-40 ${
                                  settings.audioSyncMode === mode.id
                                    ? 'bg-[#E6B95C] text-[#03060F]'
                                    : 'text-[#A3B0D4]'
                                }`}
                              >
                                {mode.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </section>

                    <section className="space-y-1">
                      <div className="flex items-center gap-2 px-1 text-[11px] font-semibold text-[#E6B95C]">
                        <Info className="w-3.5 h-3.5" />
                        <span>Emulator & About</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onScreenChange('about')}
                        className="w-full min-h-[48px] rounded-xl bg-[#0B1228]/90 border border-[#1B274D] px-3.5 py-2 flex items-center justify-between text-left hover:border-[#E6B95C]/50 transition-colors"
                      >
                        <div>
                          <div className="text-xs font-medium text-[#F4F6FC]">About & Open-Source Licenses</div>
                          <div className="text-[11px] text-[#A3B0D4]">Play! HLE Engine · Attribution</div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#E6B95C] shrink-0" />
                      </button>
                    </section>
                  </div>
                </div>
              </div>
            )}

            {/* =========================================================
                SCREEN 3: LANDSCAPE ABOUT & OPEN-SOURCE LICENSE SCREEN
            ========================================================= */}
            {screen === 'about' && (
              <div className="relative flex-1 flex flex-col overflow-hidden">
                <img
                  src={FINAL_MIX_ASSETS.twilightLandscapeBackdrop}
                  alt="Twilight Sanctuary Landscape About Backdrop"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 pointer-events-none select-none"
                />
                <div className="absolute inset-0 bg-[#060A18]/70 pointer-events-none" />

                {/* Top Bar */}
                <div className="relative z-20 h-11 pl-7 pr-4 border-b border-[#1B274D] bg-[#060A18]/85 backdrop-blur-md flex items-center justify-between shrink-0">
                  <button
                    type="button"
                    onClick={() => onScreenChange('settings')}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#F4F6FC] hover:bg-[#0B1228]"
                    aria-label="Back to Settings"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <h2 className="font-display-kh text-sm font-semibold tracking-wider text-[#F4F6FC]">
                    About & Licenses
                  </h2>
                  <div className="w-[40px]" />
                </div>

                <div className="relative z-10 flex-1 overflow-y-auto pl-8 pr-5 py-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-5 rounded-2xl bg-[#0B1228]/90 border border-[#1B274D] p-4 text-center space-y-2">
                    <div className="flex justify-center">
                      <CrownKeyholeEmblem size={48} />
                    </div>
                    <h3 className="font-display-kh text-sm font-bold text-[#F4F6FC] tracking-wide">
                      Kingdom Hearts Final Mix
                    </h3>
                    <p className="text-[11px] text-[#A3B0D4]">
                      port by Rchdjq · Companion Launcher (PS2)
                    </p>
                    <p className="text-[10px] font-mono-kh text-[#E6B95C]">
                      Android Landscape Concept · Play! Engine
                    </p>
                  </div>

                  <div className="sm:col-span-7 space-y-3">
                    <div className="rounded-xl bg-[#0B1228]/90 border border-[#1B274D] p-3.5 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#E6B95C]">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Play! Emulator Attribution</span>
                      </div>
                      <p className="text-[11px] text-[#A3B0D4] leading-relaxed">
                        <strong className="text-[#F4F6FC]">Play!</strong> Open-Source PS2 Emulator — Copyright (c) Jean-Philip Desjardins (jpd002) and contributors. Distributed under a permissive BSD-style license retaining copyright and warranty disclaimers.
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#0B1228]/90 border border-[#1B274D] p-3.5 space-y-1">
                      <div className="text-xs font-semibold text-[#F4F6FC]">Content & Copyright Notice</div>
                      <p className="text-[11px] text-[#A3B0D4] leading-relaxed">
                        Original launcher identity distinct from official branding. No copyrighted game ISOs, BIOS files, or Square Enix / Disney illustrations are bundled.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* =========================================================
                SCREEN 4: INTERACTIVE GAMEPLAY VIRTUAL PAD + IN-GAME SETTINGS
            ========================================================= */}
            {screen === 'gameplay' && (
              <div className="relative flex-1 flex flex-col overflow-hidden">
                <GameplayControllerOverlay
                  sceneId={padScene}
                  onSceneChange={onPadSceneChange}
                  buttons={padButtons}
                  onMoveButton={onMovePadButton}
                  selectedButtonId={selectedPadButtonId}
                  onSelectButton={onSelectPadButton}
                  editMode={padEditMode}
                  onToggleEditMode={onTogglePadEditMode}
                  showHudZones={showHudZones}
                  onToggleShowHudZones={onToggleShowHudZones}
                  showThumbArcs={showThumbArcs}
                  showRightStick={showRightStick}
                  virtualPadEnabled={settings.virtualPadEnabled}
                  opacity={settings.virtualPadOpacity}
                  scale={padScale}
                  aspectRatio={settings.aspectRatio}
                  rendererBackend={settings.rendererBackend}
                  resolutionScale={settings.resolutionScale}
                  onOpenInGameSettings={() => onSetInGameSettingsOpen(true)}
                />

                {inGameSettingsOpen && (
                  <InGameSettingsModal
                    initialTab={inGameSettingsTab}
                    onClose={() => onSetInGameSettingsOpen(false)}
                    settings={settings}
                    onUpdateSettings={onUpdateSettings}
                    padPresetId={padPresetId}
                    onSelectPadPreset={onSelectPadPreset}
                    padScale={padScale}
                    onPadScaleChange={onPadScaleChange}
                    showRightStick={showRightStick}
                    onToggleShowRightStick={onToggleShowRightStick}
                    showHudZones={showHudZones}
                    onToggleShowHudZones={onToggleShowHudZones}
                    onStartEditPadLayout={() => {
                      onSetInGameSettingsOpen(false);
                      onTogglePadEditMode(true);
                    }}
                    onResetPadLayout={onResetPadLayout}
                    jk02Calibration={jk02Calibration}
                    onUpdateJk02Calibration={onUpdateJk02Calibration}
                    onResetJk02Calibration={onResetJk02Calibration}
                  />
                )}
              </div>
            )}

            {/* Android Bottom Landscape Gesture Bar */}
            <div className="relative z-30 h-4 bg-[#03060F] flex items-center justify-center shrink-0">
              <span className="w-28 h-1 rounded-full bg-[#A3B0D4]/35" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
