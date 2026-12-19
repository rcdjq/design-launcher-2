import React, { useState } from 'react';
import {
  Gamepad2,
  Monitor,
  Move,
  RotateCcw,
  Sliders,
  X,
} from 'lucide-react';
import { VerifiedPlaySettings } from '../../data/finalMixDesignSystem';
import { Jk02CalibrationSettings } from '../../data/jk02Calibration';
import { PAD_PRESETS, PadPresetId } from '../../data/virtualPadLayouts';
import { launcherAudio } from '../../utils/launcherAudio';
import { Jk02CalibrationView } from './Jk02CalibrationView';

export type InGameSettingsTab = 'virtualpad' | 'display' | 'calibration';

interface InGameSettingsModalProps {
  initialTab?: InGameSettingsTab;
  onClose: () => void;
  settings: VerifiedPlaySettings;
  onUpdateSettings: <K extends keyof VerifiedPlaySettings>(
    key: K,
    value: VerifiedPlaySettings[K]
  ) => void;
  padPresetId: PadPresetId;
  onSelectPadPreset: (preset: PadPresetId) => void;
  padScale: number;
  onPadScaleChange: (value: number) => void;
  showRightStick: boolean;
  onToggleShowRightStick: () => void;
  showHudZones: boolean;
  onToggleShowHudZones: () => void;
  onStartEditPadLayout: () => void;
  onResetPadLayout: () => void;
  jk02Calibration: Jk02CalibrationSettings;
  onUpdateJk02Calibration: <K extends keyof Jk02CalibrationSettings>(
    key: K,
    value: Jk02CalibrationSettings[K]
  ) => void;
  onResetJk02Calibration: () => void;
}

export const InGameSettingsModal: React.FC<InGameSettingsModalProps> = ({
  initialTab = 'virtualpad',
  onClose,
  settings,
  onUpdateSettings,
  padPresetId,
  onSelectPadPreset,
  padScale,
  onPadScaleChange,
  showRightStick,
  onToggleShowRightStick,
  showHudZones,
  onToggleShowHudZones,
  onStartEditPadLayout,
  onResetPadLayout,
  jk02Calibration,
  onUpdateJk02Calibration,
  onResetJk02Calibration,
}) => {
  const [activeTab, setActiveTab] = useState<InGameSettingsTab>(initialTab);

  const tabs: { id: InGameSettingsTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'virtualpad', label: 'Virtual Gamepad', icon: Sliders },
    { id: 'display', label: 'Display & Rasio', icon: Monitor },
    { id: 'calibration', label: 'Kalibrasi JK02', icon: Gamepad2 },
  ];

  return (
    <div className="absolute inset-0 z-40 bg-[#03060F]/72 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="w-full h-full max-w-[740px] rounded-2xl bg-[#0B1228]/95 border border-[#E6B95C]/40 shadow-2xl flex flex-col overflow-hidden">
        {/* Top Pause Settings Bar */}
        <div className="h-11 px-3.5 border-b border-[#1B274D] bg-[#060A18]/90 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-display-kh text-xs sm:text-sm font-semibold text-[#F4F6FC] truncate">
              In-Game Settings
            </span>
          </div>

          <div className="flex items-center gap-1 bg-[#03060F] p-0.5 rounded-lg border border-[#1B274D]">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    launcherAudio.playSelect();
                    setActiveTab(tab.id);
                  }}
                  className={`px-2.5 py-1 rounded-md text-[10.5px] font-medium whitespace-nowrap flex items-center gap-1 transition-colors ${
                    active
                      ? 'bg-[#E6B95C] text-[#03060F] font-semibold'
                      : 'text-[#A3B0D4] hover:text-[#F4F6FC]'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              launcherAudio.playBack();
              onClose();
            }}
            className="min-w-[34px] min-h-[34px] rounded-lg bg-[#03060F] border border-[#1B274D] flex items-center justify-center text-[#A3B0D4] hover:text-[#F4F6FC] shrink-0"
            aria-label="Kembali ke game"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-3.5">
          {/* TAB 1: VIRTUAL GAMEPAD & EDIT LAYOUT */}
          {activeTab === 'virtualpad' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
              <div className="rounded-xl bg-[#060A18]/90 border border-[#1B274D] p-3 space-y-3">
                <div className="text-xs font-semibold text-[#E6B95C]">
                  Pengaturan Tombol Layar
                </div>

                <label className="flex items-center justify-between text-xs cursor-pointer">
                  <span className="text-[#F4F6FC]">Tampilkan Virtual Gamepad</span>
                  <input
                    type="checkbox"
                    checked={settings.virtualPadEnabled}
                    onChange={(e) => {
                      launcherAudio.playToggle();
                      onUpdateSettings('virtualPadEnabled', e.target.checked);
                    }}
                    className="w-4 h-4 accent-[#E6B95C] cursor-pointer"
                  />
                </label>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#F4F6FC]">Transparansi (Opacity)</span>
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

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#F4F6FC]">Ukuran Tombol (Scale)</span>
                    <span className="font-mono-kh text-[#E6B95C]">{Math.round(padScale * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0.75}
                    max={1.25}
                    step={0.05}
                    disabled={!settings.virtualPadEnabled}
                    value={padScale}
                    onChange={(e) => onPadScaleChange(Number(e.target.value))}
                    className="w-full accent-[#E6B95C] cursor-pointer disabled:opacity-40"
                  />
                </div>

                <label className="flex items-center justify-between text-xs cursor-pointer">
                  <span className="text-[#F4F6FC]">Tampilkan Analog Kanan (R-Stick)</span>
                  <input
                    type="checkbox"
                    checked={showRightStick}
                    onChange={() => {
                      launcherAudio.playToggle();
                      onToggleShowRightStick();
                    }}
                    className="w-4 h-4 accent-[#E6B95C] cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between text-xs cursor-pointer">
                  <span className="text-[#F4F6FC]">Batas Aman HUD Screenshot</span>
                  <input
                    type="checkbox"
                    checked={showHudZones}
                    onChange={() => {
                      launcherAudio.playToggle();
                      onToggleShowHudZones();
                    }}
                    className="w-4 h-4 accent-[#E6B95C] cursor-pointer"
                  />
                </label>
              </div>

              <div className="rounded-xl bg-[#060A18]/90 border border-[#1B274D] p-3 space-y-3">
                <div className="text-xs font-semibold text-[#E6B95C]">
                  Edit Layout & Preset Posisi
                </div>

                <div className="space-y-1.5">
                  {(Object.keys(PAD_PRESETS) as PadPresetId[]).map((id) => {
                    const preset = PAD_PRESETS[id];
                    const active = padPresetId === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          launcherAudio.playSelect();
                          onSelectPadPreset(id);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors ${
                          active
                            ? 'bg-[#101936] border-[#E6B95C] text-[#F4F6FC]'
                            : 'bg-[#03060F]/80 border-[#1B274D] text-[#A3B0D4] hover:text-[#F4F6FC]'
                        }`}
                      >
                        <div className="font-semibold flex items-center justify-between">
                          <span>{preset.name}</span>
                          {active && <span className="text-[10px] font-mono-kh text-[#E6B95C]">Aktif</span>}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      launcherAudio.playConfirm();
                      onStartEditPadLayout();
                    }}
                    className="min-h-[40px] px-3 rounded-xl bg-[#E6B95C] text-[#03060F] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#F0CA74]"
                  >
                    <Move className="w-3.5 h-3.5" />
                    <span>Edit Layout Pad</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      launcherAudio.playBack();
                      onResetPadLayout();
                    }}
                    className="min-h-[40px] px-3 rounded-xl bg-[#0B1228] border border-[#1B274D] text-[#A3B0D4] hover:text-[#F4F6FC] text-xs font-medium flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Posisi</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DISPLAY SETTINGS (ASPECT RATIO, OPENGL/VULKAN, RESOLUTION FACTOR & BUFFER) */}
          {activeTab === 'display' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
              <div className="rounded-xl bg-[#060A18]/90 border border-[#1B274D] p-3 space-y-3">
                <div className="text-xs font-semibold text-[#E6B95C]">
                  Renderer & Aspek Rasio
                </div>

                <div className="flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-medium text-[#F4F6FC]">Graphics Backend</div>
                    <div className="text-[10.5px] text-[#A3B0D4]">Ganti Vulkan / OpenGL ES</div>
                  </div>
                  <div className="flex bg-[#03060F] p-0.5 rounded-lg border border-[#1B274D] text-[11px]">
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
                        className={`px-2.5 py-1 rounded-md font-medium ${
                          settings.rendererBackend === api.id
                            ? 'bg-[#E6B95C] text-[#03060F] font-semibold'
                            : 'text-[#A3B0D4]'
                        }`}
                      >
                        {api.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-medium text-[#F4F6FC]">Aspek Rasio Layar</div>
                    <div className="text-[10.5px] text-[#A3B0D4]">4:3 Klasik vs 16:9 Widescreen</div>
                  </div>
                  <div className="flex bg-[#03060F] p-0.5 rounded-lg border border-[#1B274D] text-[11px] font-mono-kh">
                    {(['4:3', '16:9'] as const).map((ratio) => (
                      <button
                        key={ratio}
                        type="button"
                        onClick={() => {
                          launcherAudio.playSelect();
                          onUpdateSettings('aspectRatio', ratio);
                        }}
                        className={`px-2.5 py-1 rounded-md font-medium ${
                          settings.aspectRatio === ratio
                            ? 'bg-[#E6B95C] text-[#03060F] font-semibold'
                            : 'text-[#A3B0D4]'
                        }`}
                      >
                        {ratio}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center justify-between text-xs cursor-pointer pt-1 border-t border-[#1B274D]">
                  <span className="text-[#F4F6FC]">Frame Limiter (60 FPS)</span>
                  <input
                    type="checkbox"
                    checked={settings.frameLimiter}
                    onChange={(e) => {
                      launcherAudio.playToggle();
                      onUpdateSettings('frameLimiter', e.target.checked);
                    }}
                    className="w-4 h-4 accent-[#E6B95C] cursor-pointer"
                  />
                </label>
              </div>

              <div className="rounded-xl bg-[#060A18]/90 border border-[#1B274D] p-3 space-y-3">
                <div className="text-xs font-semibold text-[#E6B95C]">
                  Resolution Factor & Buffer
                </div>

                <div className="flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-medium text-[#F4F6FC]">Resolution Factor</div>
                    <div className="text-[10.5px] text-[#A3B0D4]">1x Native · 2x HD · 3x FHD</div>
                  </div>
                  <div className="flex bg-[#03060F] p-0.5 rounded-lg border border-[#1B274D] text-[11px] font-mono-kh">
                    {([1, 2, 3] as const).map((scale) => (
                      <button
                        key={scale}
                        type="button"
                        onClick={() => {
                          launcherAudio.playSelect();
                          onUpdateSettings('resolutionScale', scale);
                        }}
                        className={`px-2.5 py-1 rounded-md font-semibold ${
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

                <div className="space-y-1.5 text-xs">
                  <div className="font-medium text-[#F4F6FC]">Resolution Factor Buffer</div>
                  <div className="grid grid-cols-3 gap-1.5 bg-[#03060F] p-1 rounded-lg border border-[#1B274D] text-[10px]">
                    {(
                      [
                        { id: 'standard', label: 'Standard' },
                        { id: 'double-buffer', label: 'Double Buf' },
                        { id: 'fast-ee', label: 'Fast EE' },
                      ] as const
                    ).map((buf) => (
                      <button
                        key={buf.id}
                        type="button"
                        onClick={() => {
                          launcherAudio.playSelect();
                          onUpdateSettings('resolutionBufferMode', buf.id);
                        }}
                        className={`py-1.5 rounded-md font-medium whitespace-nowrap ${
                          settings.resolutionBufferMode === buf.id
                            ? 'bg-[#E6B95C] text-[#03060F] font-semibold'
                            : 'text-[#A3B0D4]'
                        }`}
                      >
                        {buf.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 text-xs pt-1 border-t border-[#1B274D]">
                  <span className="text-[#F4F6FC]">Audio Sync Buffer</span>
                  <div className="flex bg-[#03060F] p-0.5 rounded-lg border border-[#1B274D] text-[10.5px]">
                    {(
                      [
                        { id: 'balanced', label: 'Balanced' },
                        { id: 'low-latency', label: 'Low Latency' },
                      ] as const
                    ).map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => {
                          launcherAudio.playSelect();
                          onUpdateSettings('audioSyncMode', mode.id);
                        }}
                        className={`px-2 py-1 rounded-md font-medium ${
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
            </div>
          )}

          {/* TAB 3: KALIBRASI GAMEPAD JK02 */}
          {activeTab === 'calibration' && (
            <Jk02CalibrationView
              calibration={jk02Calibration}
              onUpdateCalibration={onUpdateJk02Calibration}
              onResetCalibration={onResetJk02Calibration}
              compact
            />
          )}
        </div>
      </div>
    </div>
  );
};
