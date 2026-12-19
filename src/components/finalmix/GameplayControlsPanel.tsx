import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Eye,
  Move,
  RotateCcw,
} from 'lucide-react';
import {
  GAMEPLAY_SCENES,
  GameplaySceneId,
  PAD_BUTTON_ORDER,
  PAD_PRESETS,
  PadButtonConfig,
  PadButtonId,
  PadPresetId,
} from '../../data/virtualPadLayouts';

interface GameplayControlsPanelProps {
  presetId: PadPresetId;
  onSelectPreset: (preset: PadPresetId) => void;
  sceneId: GameplaySceneId;
  onSelectScene: (scene: GameplaySceneId) => void;
  buttons: Record<PadButtonId, PadButtonConfig>;
  selectedButtonId: PadButtonId;
  onSelectButton: (id: PadButtonId) => void;
  onUpdateButton: (id: PadButtonId, patch: Partial<PadButtonConfig>) => void;
  onResetLayout: () => void;
  editMode: boolean;
  onToggleEditMode: (enabled: boolean) => void;
  showHudZones: boolean;
  onToggleShowHudZones: () => void;
  showThumbArcs: boolean;
  onToggleShowThumbArcs: () => void;
  showRightStick: boolean;
  onToggleShowRightStick: () => void;
  opacity: number;
  onOpacityChange: (value: number) => void;
  scale: number;
  onScaleChange: (value: number) => void;
  onFocusPhoneGameplay: () => void;
}

export const GameplayControlsPanel: React.FC<GameplayControlsPanelProps> = ({
  presetId,
  onSelectPreset,
  sceneId,
  onSelectScene,
  buttons,
  selectedButtonId,
  onSelectButton,
  onUpdateButton,
  onResetLayout,
  editMode,
  onToggleEditMode,
  showHudZones,
  onToggleShowHudZones,
  showThumbArcs,
  onToggleShowThumbArcs,
  showRightStick,
  onToggleShowRightStick,
  opacity,
  onOpacityChange,
  scale,
  onScaleChange,
  onFocusPhoneGameplay,
}) => {
  const [copiedJson, setCopiedJson] = useState(false);

  const selected = buttons[selectedButtonId];

  const buildLayoutJson = () => {
    const payload = {
      preset: presetId,
      opacity,
      scale,
      showRightStick,
      aspectReference: '19.5:9 landscape (4:3 gameplay pillarbox)',
      buttons: PAD_BUTTON_ORDER.map((id) => ({
        id,
        label: buttons[id].label,
        khRole: buttons[id].khRole,
        shortcutSpell: buttons[id].shortcutSpell ?? null,
        xPercent: buttons[id].x,
        yPercent: buttons[id].y,
        baseSizePx: buttons[id].size,
      })),
    };
    return JSON.stringify(payload, null, 2);
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(buildLayoutJson());
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([buildLayoutJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kh_virtualpad_${presetId}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Intro & Actions */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h3 className="font-display-kh text-lg font-semibold text-[#F4F6FC]">
            Tata Letak Tombol Gameplay (PS2 VirtualPad)
          </h3>
          <p className="text-sm text-[#A3B0D4] mt-1 leading-relaxed">
            Posisi tombol disesuaikan langsung dari 3 screenshot YouTube Anda: arena tengah tetap bersih, menu{' '}
            <span className="text-[#F4F6FC]">Commands / Shortcuts</span> di kiri bawah dan{' '}
            <span className="text-[#F4F6FC]">HP / MP / Drive</span> di kanan bawah tidak tertutup jempol, serta{' '}
            <span className="text-[#F4F6FC]">L1</span> mudah ditahan untuk kombo sihir cepat.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onToggleEditMode(!editMode);
              onFocusPhoneGameplay();
            }}
            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
              editMode
                ? 'bg-[#4E3A7E] text-[#F4F6FC]'
                : 'bg-[#060A18] border border-[#E6B95C]/45 text-[#E6B95C] hover:bg-[#101936]'
            }`}
          >
            <Move className="w-3.5 h-3.5" />
            <span>{editMode ? 'Selesai Edit' : 'Geser Tombol'}</span>
          </button>

          <button
            type="button"
            onClick={onResetLayout}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#060A18] border border-[#1B274D] text-xs font-medium text-[#A3B0D4] hover:text-[#F4F6FC] flex items-center gap-1.5 whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleCopyJson}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#060A18] border border-[#1B274D] text-xs font-medium text-[#F4F6FC] hover:border-[#E6B95C]/60 flex items-center gap-1.5 whitespace-nowrap"
          >
            {copiedJson ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#E6B95C]" />}
            <span>{copiedJson ? 'Disalin' : 'Salin JSON'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadJson}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#E6B95C] text-[#03060F] text-xs font-bold hover:bg-[#F0CA74] flex items-center gap-1.5 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh JSON</span>
          </button>
        </div>
      </div>

      {/* 3 Preset Layout Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {(Object.keys(PAD_PRESETS) as PadPresetId[]).map((id) => {
          const preset = PAD_PRESETS[id];
          const active = presetId === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                onSelectPreset(id);
                onFocusPhoneGameplay();
              }}
              className={`text-left rounded-xl p-4 border transition-colors ${
                active
                  ? 'bg-[#101936] border-[#E6B95C]'
                  : 'bg-[#060A18] border-[#1B274D] hover:border-[#E6B95C]/45'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#F4F6FC]">{preset.name}</span>
                {active && (
                  <span className="text-[11px] font-mono-kh text-[#E6B95C] shrink-0">Aktif</span>
                )}
              </div>
              <p className="text-xs text-[#A3B0D4] mt-1.5 leading-relaxed">{preset.subtitle}</p>
              <p className="text-[11px] font-mono-kh text-[#A3B0D4]/80 mt-2">{preset.aspectNote}</p>
            </button>
          );
        })}
      </div>

      {/* Live Sliders & Selected Button Fine-Tuner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Global Controls */}
        <div className="lg:col-span-5 rounded-xl bg-[#060A18] border border-[#1B274D] p-4 space-y-4">
          <div className="text-xs font-semibold text-[#E6B95C]">Pengaturan Kenyamanan</div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#F4F6FC]">Transparansi (Opacity)</span>
              <span className="font-mono-kh text-[#E6B95C]">{opacity}%</span>
            </div>
            <input
              type="range"
              min={25}
              max={100}
              step={5}
              value={opacity}
              onChange={(e) => onOpacityChange(Number(e.target.value))}
              className="w-full accent-[#E6B95C] cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#F4F6FC]">Ukuran Tombol (Scale)</span>
              <span className="font-mono-kh text-[#E6B95C]">{Math.round(scale * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.75}
              max={1.25}
              step={0.05}
              value={scale}
              onChange={(e) => onScaleChange(Number(e.target.value))}
              className="w-full accent-[#E6B95C] cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 gap-2 pt-1 border-t border-[#1B274D]">
            <label className="min-h-[36px] flex items-center justify-between text-xs cursor-pointer">
              <span className="text-[#F4F6FC]">Tampilkan batas aman HUD</span>
              <input
                type="checkbox"
                checked={showHudZones}
                onChange={onToggleShowHudZones}
                className="w-4 h-4 accent-[#E6B95C] cursor-pointer"
              />
            </label>
            <label className="min-h-[36px] flex items-center justify-between text-xs cursor-pointer">
              <span className="text-[#F4F6FC]">Lengkungan jangkauan jempol</span>
              <input
                type="checkbox"
                checked={showThumbArcs}
                onChange={onToggleShowThumbArcs}
                className="w-4 h-4 accent-[#E6B95C] cursor-pointer"
              />
            </label>
            <label className="min-h-[36px] flex items-center justify-between text-xs cursor-pointer">
              <span className="text-[#F4F6FC]">Tampilkan Right Analog (R-Stick)</span>
              <input
                type="checkbox"
                checked={showRightStick}
                onChange={onToggleShowRightStick}
                className="w-4 h-4 accent-[#E6B95C] cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Fine-Tune Coordinates per Button */}
        <div className="lg:col-span-7 rounded-xl bg-[#060A18] border border-[#1B274D] p-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#E6B95C]">
              Atur Posisi Tombol Terpilih
            </span>
            <span className="text-[11px] font-mono-kh text-[#A3B0D4]">
              X {selected.x.toFixed(1)}% · Y {selected.y.toFixed(1)}% · {selected.size}px
            </span>
          </div>

          {/* Button Selector Grid */}
          <div className="flex flex-wrap gap-1.5">
            {PAD_BUTTON_ORDER.map((id) => {
              const b = buttons[id];
              if (b.optional && !showRightStick) return null;
              const active = selectedButtonId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectButton(id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono-kh font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#E6B95C] text-[#03060F] font-semibold'
                      : 'bg-[#0B1228] border border-[#1B274D] text-[#A3B0D4] hover:text-[#F4F6FC]'
                  }`}
                >
                  {b.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Role explanation */}
          <div className="rounded-lg bg-[#0B1228] border border-[#1B274D] px-3 py-2 text-xs">
            <span className="font-semibold text-[#F4F6FC]">{selected.label}</span>
            <span className="text-[#A3B0D4] mx-1.5">·</span>
            <span className="text-[#A3B0D4]">{selected.khRole}</span>
          </div>

          {/* X, Y, Size Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-[#A3B0D4]">Posisi X</span>
                <span className="font-mono-kh text-[#F4F6FC]">{selected.x.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={96}
                step={0.5}
                value={selected.x}
                onChange={(e) => onUpdateButton(selected.id, { x: Number(e.target.value) })}
                className="w-full accent-[#E6B95C] cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-[#A3B0D4]">Posisi Y</span>
                <span className="font-mono-kh text-[#F4F6FC]">{selected.y.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min={9}
                max={92}
                step={0.5}
                value={selected.y}
                onChange={(e) => onUpdateButton(selected.id, { y: Number(e.target.value) })}
                className="w-full accent-[#E6B95C] cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-[#A3B0D4]">Diameter</span>
                <span className="font-mono-kh text-[#F4F6FC]">{selected.size}px</span>
              </div>
              <input
                type="range"
                min={34}
                max={116}
                step={2}
                value={selected.size}
                onChange={(e) => onUpdateButton(selected.id, { size: Number(e.target.value) })}
                className="w-full accent-[#E6B95C] cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Screenshot Verification Strip */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#E6B95C]">
            Cek Layout di Ketiga Screenshot Anda
          </span>
          <span className="text-[11px] text-[#A3B0D4]">
            Klik gambar untuk menguji posisi tombol di layar HP
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {GAMEPLAY_SCENES.map((scene) => {
            const active = sceneId === scene.id;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => {
                  onSelectScene(scene.id);
                  onFocusPhoneGameplay();
                }}
                className={`text-left rounded-xl overflow-hidden border transition-colors ${
                  active
                    ? 'bg-[#101936] border-[#E6B95C]'
                    : 'bg-[#060A18] border-[#1B274D] hover:border-[#E6B95C]/45'
                }`}
              >
                <div className="relative aspect-[19.5/9] w-full overflow-hidden bg-black">
                  <img
                    src={scene.imageUrl}
                    alt={scene.label}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#F4F6FC]">{scene.label}</span>
                    <Eye className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#E6B95C]' : 'text-[#A3B0D4]'}`} />
                  </div>
                  <p className="text-[11px] text-[#A3B0D4] leading-relaxed">{scene.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Concise Ergonomic Rationale */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs text-[#A3B0D4] leading-relaxed">
        <div className="rounded-xl bg-[#060A18] border border-[#1B274D] p-4 space-y-1.5">
          <div className="font-semibold text-[#F4F6FC]">Kenapa posisi kiri & kanan diangkat?</div>
          <p>
            Pada screenshot 4:3 di layar HP lebar (19.5:9), sudut kiri bawah terisi menu{' '}
            <span className="text-[#F4F6FC]">Commands / Shortcuts</span> dan kanan bawah terisi{' '}
            <span className="text-[#F4F6FC]">HP / MP / Drive</span>. Mengangkat analog kiri dan
            tombol wajah tepat di atas kedua panel menjaga teks sihir & sisa HP selalu terlihat jelas.
          </p>
        </div>
        <div className="rounded-xl bg-[#060A18] border border-[#1B274D] p-4 space-y-1.5">
          <div className="font-semibold text-[#F4F6FC]">Prioritas kombo L1 + Shortcuts</div>
          <p>
            Saat melawan boss cepat, <span className="text-[#F4F6FC]">L1</span> diperbesar di
            kiri atas agar mudah ditahan telunjuk sambil menekan{' '}
            <span className="text-[#F4F6FC]">○ Reflera</span>,{' '}
            <span className="text-[#F4F6FC]">△ Fira</span>,{' '}
            <span className="text-[#F4F6FC]">□ Blizzara</span>, atau{' '}
            <span className="text-[#F4F6FC]">✕ Thundara</span>. Klik dua kali L1 di layar HP untuk
            mengunci mode Shortcuts saat mencoba.
          </p>
        </div>
      </div>
    </div>
  );
};
