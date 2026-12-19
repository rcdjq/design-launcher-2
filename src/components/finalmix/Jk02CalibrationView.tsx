import React, { useEffect, useRef, useState } from 'react';
import { Crosshair, RotateCcw } from 'lucide-react';
import {
  DEFAULT_JK02_CALIBRATION,
  JK02_HOTSPOTS,
  JK02_SPRITES,
  Jk02CalibrationSettings,
  Jk02Hotspot,
  Jk02HotspotId,
} from '../../data/jk02Calibration';
import { launcherAudio } from '../../utils/launcherAudio';

interface Jk02CalibrationViewProps {
  calibration: Jk02CalibrationSettings;
  onUpdateCalibration: <K extends keyof Jk02CalibrationSettings>(
    key: K,
    value: Jk02CalibrationSettings[K]
  ) => void;
  onResetCalibration: () => void;
  compact?: boolean;
}

export const Jk02CalibrationView: React.FC<Jk02CalibrationViewProps> = ({
  calibration,
  onUpdateCalibration,
  onResetCalibration,
  compact = false,
}) => {
  const [selectedHotspot, setSelectedHotspot] = useState<Jk02Hotspot>(JK02_HOTSPOTS[1]);
  const [activePhysicalButtons, setActivePhysicalButtons] = useState<Set<number>>(new Set());
  const [connectedPadName, setConnectedPadName] = useState<string | null>(null);
  const [rawAxes, setRawAxes] = useState({ lx: 0, ly: 0, rx: 0, ry: 0 });
  const [simulatedStick, setSimulatedStick] = useState<{
    side: 'left' | 'right';
    x: number;
    y: number;
  } | null>(null);

  const stickDragRef = useRef<{ side: 'left' | 'right'; rect: DOMRect; pointerId: number } | null>(
    null
  );

  // Poll browser Gamepad API when physical JK02 Bluetooth/USB HID controller is connected
  useEffect(() => {
    let rafId = 0;
    const poll = () => {
      if (typeof navigator !== 'undefined' && typeof navigator.getGamepads === 'function') {
        const pads = navigator.getGamepads();
        const pad = Array.from(pads).find((p) => p && p.connected);
        if (pad) {
          setConnectedPadName(pad.id);
          const lx = pad.axes[0] ?? 0;
          const ly = pad.axes[1] ?? 0;
          const rx = pad.axes[2] ?? 0;
          const ry = pad.axes[3] ?? 0;
          setRawAxes({ lx, ly, rx, ry });

          const pressed = new Set<number>();
          pad.buttons.forEach((btn, idx) => {
            if (btn.pressed || btn.value > calibration.triggerThreshold / 100) {
              pressed.add(idx);
            }
          });
          setActivePhysicalButtons(pressed);
        } else {
          setConnectedPadName(null);
          setActivePhysicalButtons(new Set());
        }
      }
      rafId = window.requestAnimationFrame(poll);
    };
    rafId = window.requestAnimationFrame(poll);
    return () => window.cancelAnimationFrame(rafId);
  }, [calibration.triggerThreshold]);

  const effectiveLx =
    simulatedStick?.side === 'left'
      ? simulatedStick.x
      : Math.max(-1, Math.min(1, rawAxes.lx - calibration.leftCenterOffsetX));
  const effectiveLy =
    simulatedStick?.side === 'left'
      ? simulatedStick.y
      : Math.max(-1, Math.min(1, rawAxes.ly - calibration.leftCenterOffsetY));

  const effectiveRx =
    simulatedStick?.side === 'right'
      ? simulatedStick.x
      : Math.max(-1, Math.min(1, rawAxes.rx - calibration.rightCenterOffsetX));
  const rawEffectiveRy =
    simulatedStick?.side === 'right'
      ? simulatedStick.y
      : Math.max(-1, Math.min(1, rawAxes.ry - calibration.rightCenterOffsetY));
  const effectiveRy = calibration.invertRightY ? -rawEffectiveRy : rawEffectiveRy;

  const leftMag = Math.hypot(effectiveLx, effectiveLy) * 100;
  const rightMag = Math.hypot(effectiveRx, effectiveRy) * 100;
  const leftActive = leftMag >= calibration.leftDeadzone;
  const rightActive = rightMag >= calibration.rightDeadzone;

  const handleRecenter = () => {
    launcherAudio.playConfirm();
    onUpdateCalibration('leftCenterOffsetX', Number(rawAxes.lx.toFixed(3)));
    onUpdateCalibration('leftCenterOffsetY', Number(rawAxes.ly.toFixed(3)));
    onUpdateCalibration('rightCenterOffsetX', Number(rawAxes.rx.toFixed(3)));
    onUpdateCalibration('rightCenterOffsetY', Number(rawAxes.ry.toFixed(3)));
  };

  const handleStickPointerDown = (e: React.PointerEvent, side: 'left' | 'right') => {
    e.preventDefault();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    stickDragRef.current = { side, rect, pointerId: e.pointerId };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    updateSimStick(e.clientX, e.clientY, rect, side);
    launcherAudio.playToggle();
  };

  const updateSimStick = (
    clientX: number,
    clientY: number,
    rect: DOMRect,
    side: 'left' | 'right'
  ) => {
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width / 2;
    let dx = (clientX - cx) / maxR;
    let dy = (clientY - cy) / maxR;
    const dist = Math.hypot(dx, dy);
    if (dist > 1) {
      dx /= dist;
      dy /= dist;
    }
    setSimulatedStick({ side, x: dx, y: dy });
  };

  const handleStickPointerMove = (e: React.PointerEvent) => {
    if (!stickDragRef.current || stickDragRef.current.pointerId !== e.pointerId) return;
    updateSimStick(
      e.clientX,
      e.clientY,
      stickDragRef.current.rect,
      stickDragRef.current.side
    );
  };

  const handleStickPointerUp = (e: React.PointerEvent) => {
    if (stickDragRef.current?.pointerId === e.pointerId) {
      stickDragRef.current = null;
      setSimulatedStick(null);
    }
  };

  const getHotspotSelected = (spot: Jk02Hotspot) =>
    selectedHotspot.id === spot.id ||
    (spot.gamepadBtnIndex !== undefined && activePhysicalButtons.has(spot.gamepadBtnIndex));

  const renderStickGauge = (
    side: 'left' | 'right',
    title: string,
    xVal: number,
    yVal: number,
    deadzonePct: number,
    isActive: boolean
  ) => {
    const size = compact ? 64 : 84;
    const dzPx = (deadzonePct / 100) * size;
    const dotLeft = 50 + xVal * 42;
    const dotTop = 50 + yVal * 42;

    return (
      <div className="rounded-xl bg-[#060A18]/90 border border-[#1B274D] p-2.5 flex items-center gap-3">
        <div
          onPointerDown={(e) => handleStickPointerDown(e, side)}
          onPointerMove={handleStickPointerMove}
          onPointerUp={handleStickPointerUp}
          onPointerCancel={handleStickPointerUp}
          style={{ width: size, height: size }}
          className="relative shrink-0 rounded-full bg-[#03060F] border border-[#1B274D] cursor-grab active:cursor-grabbing touch-none"
          title="Geser titik untuk tes deadzone analog"
        >
          <div className="absolute inset-x-0 top-1/2 h-px bg-[#1B274D]/80 pointer-events-none" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-[#1B274D]/80 pointer-events-none" />
          {/* Deadzone Ring */}
          <div
            style={{ width: dzPx, height: dzPx }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#E6B95C]/65 bg-[#E6B95C]/10 pointer-events-none"
          />
          {/* Live Stick Dot */}
          <div
            style={{ left: `${dotLeft}%`, top: `${dotTop}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full pointer-events-none transition-colors ${
              isActive
                ? 'bg-[#E6B95C] shadow-[0_0_8px_rgba(230,185,92,0.9)]'
                : 'bg-[#A3B0D4]'
            }`}
          />
        </div>

        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-center justify-between gap-1 text-[11px]">
            <span className="font-semibold text-[#F4F6FC] truncate">{title}</span>
            <span className="font-mono-kh text-[#E6B95C] shrink-0">DZ {deadzonePct}%</span>
          </div>
          <div className="text-[10px] font-mono-kh text-[#A3B0D4]">
            X {xVal.toFixed(2)} · Y {yVal.toFixed(2)} · {isActive ? 'Aktif' : 'Deadzone'}
          </div>
          <input
            type="range"
            min={0}
            max={35}
            step={1}
            value={deadzonePct}
            onChange={(e) => {
              onUpdateCalibration(
                side === 'left' ? 'leftDeadzone' : 'rightDeadzone',
                Number(e.target.value)
              );
            }}
            className="w-full accent-[#E6B95C] cursor-pointer"
          />
        </div>
      </div>
    );
  };

  return (
    <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-12 gap-3' : 'lg:grid-cols-12 gap-5'} items-start`}>
      {/* Left Column: Cropped JK02 Hardware Sprite + Interactive Hotspots */}
      <div className={`${compact ? 'sm:col-span-6' : 'lg:col-span-6'} space-y-2.5`}>
        <div className="rounded-xl bg-[#060A18]/90 border border-[#1B274D] p-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="font-semibold text-[#E6B95C]">
              Sprite Gamepad JK02 (Potongan Artifact)
            </span>
            <span className="font-mono-kh text-[#A3B0D4] truncate max-w-[160px]">
              {connectedPadName ? 'HID Terhubung' : 'Mode Simulasi'}
            </span>
          </div>

          {/* Cropped JK02 Full Sprite with Interactive Button/Stick Hotspots */}
          <div className="relative w-full aspect-[680/285] bg-[radial-gradient(circle_at_center,rgba(32,50,104,0.35)_0%,rgba(3,6,15,0.92)_85%)] rounded-lg border border-[#1B274D]/80 flex items-center justify-center overflow-hidden">
            <img
              src={JK02_SPRITES.full}
              alt="Sprite Gamepad JK02 Telescopic"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain select-none pointer-events-none"
            />

            {JK02_HOTSPOTS.map((spot: Jk02Hotspot) => {
              const active = getHotspotSelected(spot);
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => {
                    launcherAudio.playSelect();
                    setSelectedHotspot(spot);
                  }}
                  style={{
                    left: `${spot.x}%`,
                    top: `${spot.y}%`,
                    width: `${spot.w}%`,
                    height: `${spot.h}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all ${
                    spot.shape === 'circle' ? 'rounded-full' : 'rounded-md'
                  } ${
                    active
                      ? 'bg-[#E6B95C]/35 border-2 border-[#E6B95C] shadow-[0_0_12px_rgba(230,185,92,0.8)]'
                      : 'bg-transparent border border-transparent hover:border-[#F4F6FC]/55 hover:bg-[#F4F6FC]/10'
                  }`}
                  title={`${spot.jk02Label} → ${spot.ps2Role}`}
                  aria-label={`Pilih ${spot.jk02Label}`}
                />
              );
            })}
          </div>

          {/* Selected JK02 Control Readout + Grip Zoom Previews */}
          <div className="flex items-center gap-2.5 rounded-lg bg-[#03060F]/90 border border-[#1B274D] px-2.5 py-2">
            <img
              src={
                ['l1', 'l2', 'lstick', 'dpad', 'share', 'select'].includes(selectedHotspot.id)
                  ? JK02_SPRITES.leftGrip
                  : JK02_SPRITES.rightGrip
              }
              alt="Grip JK02 terpilih"
              referrerPolicy="no-referrer"
              className="w-8 h-14 object-contain shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-[#F4F6FC] truncate">
                JK02: {selectedHotspot.jk02Label}
              </div>
              <div className="text-[11px] text-[#E6B95C] truncate">
                Fungsi PS2: {selectedHotspot.ps2Role}
              </div>
              <div className="text-[10px] text-[#A3B0D4]">
                Ketuk tombol pada gambar JK02 atau tekan kontroler Bluetooth Anda
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Stick Deadzone Calibrators, Re-Center & Mapping */}
      <div className={`${compact ? 'sm:col-span-6' : 'lg:col-span-6'} space-y-2.5`}>
        {renderStickGauge(
          'left',
          'Analog Kiri (Gerak)',
          effectiveLx,
          effectiveLy,
          calibration.leftDeadzone,
          leftActive
        )}

        {renderStickGauge(
          'right',
          'Analog Kanan (Kamera)',
          effectiveRx,
          effectiveRy,
          calibration.rightDeadzone,
          rightActive
        )}

        {/* Trigger Threshold, Face Mapping & Calibration Actions */}
        <div className="rounded-xl bg-[#060A18]/90 border border-[#1B274D] p-2.5 space-y-2.5">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#F4F6FC] font-medium">Ambang Trigger (L2 / R2)</span>
              <span className="font-mono-kh text-[#E6B95C]">{calibration.triggerThreshold}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={80}
              step={5}
              value={calibration.triggerThreshold}
              onChange={(e) => onUpdateCalibration('triggerThreshold', Number(e.target.value))}
              className="w-full accent-[#E6B95C] cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="text-[#F4F6FC]">Mapping ABXY ↔ PS2</span>
            <div className="flex bg-[#03060F] p-0.5 rounded-lg border border-[#1B274D] text-[10px]">
              {(
                [
                  { id: 'ps2-positional', label: 'Posisi PS2 (A=✕)' },
                  { id: 'nintendo-label', label: 'Label (B=✕)' },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    launcherAudio.playSelect();
                    onUpdateCalibration('faceMappingMode', mode.id);
                  }}
                  className={`px-2 py-1 rounded-md font-medium whitespace-nowrap ${
                    calibration.faceMappingMode === mode.id
                      ? 'bg-[#E6B95C] text-[#03060F]'
                      : 'text-[#A3B0D4]'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center justify-between text-[11px] cursor-pointer">
            <span className="text-[#F4F6FC]">Invert Sumbu Y Kamera (R-Stick)</span>
            <input
              type="checkbox"
              checked={calibration.invertRightY}
              onChange={(e) => {
                launcherAudio.playToggle();
                onUpdateCalibration('invertRightY', e.target.checked);
              }}
              className="w-4 h-4 accent-[#E6B95C] cursor-pointer"
            />
          </label>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={handleRecenter}
              className="min-h-[36px] px-2.5 rounded-lg bg-[#E6B95C] text-[#03060F] text-[11px] font-bold flex items-center justify-center gap-1.5 hover:bg-[#F0CA74]"
            >
              <Crosshair className="w-3.5 h-3.5" />
              <span>Kalibrasi Tengah</span>
            </button>
            <button
              type="button"
              onClick={() => {
                launcherAudio.playBack();
                onResetCalibration();
              }}
              className="min-h-[36px] px-2.5 rounded-lg bg-[#0B1228] border border-[#1B274D] text-[#A3B0D4] hover:text-[#F4F6FC] text-[11px] font-medium flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset ({DEFAULT_JK02_CALIBRATION.leftDeadzone}%)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
