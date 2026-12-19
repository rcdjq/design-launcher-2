import React, { useEffect, useRef, useState } from 'react';
import { Move, Eye, EyeOff, Settings } from 'lucide-react';
import {
  GAMEPLAY_SCENES,
  GameplaySceneId,
  HUD_EXCLUSION_ZONES,
  PAD_BUTTON_ORDER,
  PadButtonConfig,
  PadButtonId,
} from '../../data/virtualPadLayouts';
import { launcherAudio } from '../../utils/launcherAudio';

interface GameplayControllerOverlayProps {
  sceneId: GameplaySceneId;
  onSceneChange: (scene: GameplaySceneId) => void;
  buttons: Record<PadButtonId, PadButtonConfig>;
  onMoveButton: (id: PadButtonId, x: number, y: number) => void;
  selectedButtonId: PadButtonId;
  onSelectButton: (id: PadButtonId) => void;
  editMode: boolean;
  onToggleEditMode: (enabled: boolean) => void;
  showHudZones: boolean;
  onToggleShowHudZones: () => void;
  showThumbArcs: boolean;
  showRightStick: boolean;
  virtualPadEnabled: boolean;
  opacity: number; // 20 - 100
  scale: number; // 0.75 - 1.25
  aspectRatio: '4:3' | '16:9';
  rendererBackend: 'vulkan' | 'opengl';
  resolutionScale: 1 | 2 | 3;
  onOpenInGameSettings: () => void;
}

const FACE_COLORS: Record<'triangle' | 'circle' | 'square' | 'cross', { border: string; text: string; activeBg: string }> = {
  triangle: {
    border: 'border-[#5CE09C]/75',
    text: 'text-[#84F0B7]',
    activeBg: 'bg-[#5CE09C]/35 shadow-[0_0_18px_rgba(92,224,156,0.55)]',
  },
  circle: {
    border: 'border-[#F27A82]/75',
    text: 'text-[#FFA3A9]',
    activeBg: 'bg-[#F27A82]/35 shadow-[0_0_18px_rgba(242,122,130,0.55)]',
  },
  square: {
    border: 'border-[#E693C4]/75',
    text: 'text-[#F5B7DC]',
    activeBg: 'bg-[#E693C4]/35 shadow-[0_0_18px_rgba(230,147,196,0.55)]',
  },
  cross: {
    border: 'border-[#73B8FF]/80',
    text: 'text-[#A8D4FF]',
    activeBg: 'bg-[#73B8FF]/35 shadow-[0_0_18px_rgba(115,184,255,0.55)]',
  },
};

export const GameplayControllerOverlay: React.FC<GameplayControllerOverlayProps> = ({
  sceneId,
  onSceneChange,
  buttons,
  onMoveButton,
  selectedButtonId,
  onSelectButton,
  editMode,
  onToggleEditMode,
  showHudZones,
  onToggleShowHudZones,
  showThumbArcs,
  showRightStick,
  virtualPadEnabled,
  opacity,
  scale,
  aspectRatio,
  rendererBackend,
  resolutionScale,
  onOpenInGameSettings,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef<{ id: PadButtonId; pointerId: number } | null>(null);
  const stickDragRef = useRef<{ id: 'lstick' | 'rstick'; rect: DOMRect; pointerId: number } | null>(null);

  const [pressedIds, setPressedIds] = useState<Set<PadButtonId>>(new Set());
  const [l1Locked, setL1Locked] = useState(false);
  const [activeFeedback, setActiveFeedback] = useState<string>('Ketuk atau tahan tombol untuk tes');
  const [lstickOffset, setLstickOffset] = useState({ x: 0, y: 0 });
  const [rstickOffset, setRstickOffset] = useState({ x: 0, y: 0 });
  const [dpadDir, setDpadDir] = useState<string | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);

  const activeScene = GAMEPLAY_SCENES.find((s) => s.id === sceneId) ?? GAMEPLAY_SCENES[0];
  const shortcutsVisible = l1Locked || pressedIds.has('l1') || sceneId === 'shortcuts';

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  const flashFeedback = (text: string) => {
    setActiveFeedback(text);
    if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = window.setTimeout(() => {
      setActiveFeedback(
        editMode ? 'Mode Edit: geser tombol ke posisi nyaman' : 'Ketuk atau tahan tombol untuk tes'
      );
    }, 1700);
  };

  useEffect(() => {
    setActiveFeedback(
      editMode ? 'Mode Edit: geser tombol ke posisi nyaman' : 'Ketuk atau tahan tombol untuk tes'
    );
  }, [editMode]);

  const setPressed = (id: PadButtonId, isDown: boolean) => {
    setPressedIds((prev) => {
      const next = new Set(prev);
      if (isDown) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  // Dragging button positions in Edit Mode
  const handleEditPointerDown = (e: React.PointerEvent, id: PadButtonId) => {
    if (!editMode) return;
    e.stopPropagation();
    e.preventDefault();
    onSelectButton(id);
    draggingRef.current = { id, pointerId: e.pointerId };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handleEditPointerMove = (e: React.PointerEvent) => {
    if (!editMode || !draggingRef.current || !containerRef.current) return;
    if (draggingRef.current.pointerId !== e.pointerId) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rawX = ((e.clientX - rect.left) / rect.width) * 100;
    const rawY = ((e.clientY - rect.top) / rect.height) * 100;
    const clampedX = Math.max(4.5, Math.min(96.0, Math.round(rawX * 2) / 2));
    const clampedY = Math.max(8.5, Math.min(92.0, Math.round(rawY * 2) / 2));
    onMoveButton(draggingRef.current.id, clampedX, clampedY);
  };

  const handleEditPointerUp = (e: React.PointerEvent) => {
    if (draggingRef.current?.pointerId === e.pointerId) {
      draggingRef.current = null;
    }
  };

  // Live Play-Test button press feedback
  const handleButtonDown = (e: React.PointerEvent, cfg: PadButtonConfig) => {
    if (editMode) {
      handleEditPointerDown(e, cfg.id);
      return;
    }
    e.stopPropagation();
    onSelectButton(cfg.id);
    setPressed(cfg.id, true);

    if (cfg.id === 'start') {
      launcherAudio.playSelect();
      onOpenInGameSettings();
      return;
    }

    if (cfg.id === 'l1') {
      flashFeedback('L1 ditahan · Mode Shortcuts aktif (Reflera / Fira / Blizzara / Thundara)');
    } else if (cfg.shortcutSpell && shortcutsVisible) {
      flashFeedback(`L1 + ${cfg.shortLabel} → ${cfg.shortcutSpell}`);
    } else {
      flashFeedback(`${cfg.label} · ${cfg.khRole}`);
    }
  };

  const handleButtonUp = (e: React.PointerEvent, cfg: PadButtonConfig) => {
    if (editMode) {
      handleEditPointerUp(e);
      return;
    }
    e.stopPropagation();
    setPressed(cfg.id, false);
  };

  // Analog stick thumb deflection in Play-Test mode
  const handleStickDown = (e: React.PointerEvent, id: 'lstick' | 'rstick') => {
    if (editMode) {
      handleEditPointerDown(e, id);
      return;
    }
    e.stopPropagation();
    onSelectButton(id);
    setPressed(id, true);
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    stickDragRef.current = { id, rect, pointerId: e.pointerId };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    updateStickOffset(e.clientX, e.clientY, rect, id);
    flashFeedback(id === 'lstick' ? 'Left Analog · Gerak Sora' : 'Right Analog · Putar Kamera');
  };

  const updateStickOffset = (clientX: number, clientY: number, rect: DOMRect, id: 'lstick' | 'rstick') => {
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxDist = rect.width * 0.28;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    const ratio = dist > maxDist && dist > 0 ? maxDist / dist : 1;
    const next = { x: dx * ratio, y: dy * ratio };
    if (id === 'lstick') setLstickOffset(next);
    else setRstickOffset(next);
  };

  const handleStickMove = (e: React.PointerEvent, id: 'lstick' | 'rstick') => {
    if (editMode) {
      handleEditPointerMove(e);
      return;
    }
    if (!stickDragRef.current || stickDragRef.current.id !== id || stickDragRef.current.pointerId !== e.pointerId) {
      return;
    }
    updateStickOffset(e.clientX, e.clientY, stickDragRef.current.rect, id);
  };

  const handleStickUp = (e: React.PointerEvent, id: 'lstick' | 'rstick') => {
    if (editMode) {
      handleEditPointerUp(e);
      return;
    }
    if (stickDragRef.current?.id === id && stickDragRef.current.pointerId === e.pointerId) {
      stickDragRef.current = null;
    }
    setPressed(id, false);
    if (id === 'lstick') setLstickOffset({ x: 0, y: 0 });
    else setRstickOffset({ x: 0, y: 0 });
  };

  const handleDpadPress = (e: React.PointerEvent, dir: string, cfg: PadButtonConfig) => {
    if (editMode) return;
    e.stopPropagation();
    setDpadDir(dir);
    onSelectButton(cfg.id);
    flashFeedback(`D-Pad ${dir} · Gulir Commands / Magic / Limit Form`);
  };

  const opacityStyle = Math.max(0.2, Math.min(1, opacity / 100));

  const renderControl = (id: PadButtonId) => {
    const cfg = buttons[id];
    if (cfg.optional && !showRightStick) return null;

    const isSelected = selectedButtonId === id;
    const isPressed = pressedIds.has(id) || (id === 'l1' && l1Locked);
    const scaledSize = Math.round(cfg.size * scale);

    const positionStyle: React.CSSProperties = {
      left: `${cfg.x}%`,
      top: `${cfg.y}%`,
      transform: 'translate(-50%, -50%)',
      opacity: editMode ? Math.max(opacityStyle, 0.85) : opacityStyle,
    };

    const editRingClass = editMode && isSelected
      ? 'ring-2 ring-[#E6B95C] ring-offset-1 ring-offset-transparent'
      : editMode
      ? 'ring-1 ring-dashed ring-[#F4F6FC]/45'
      : '';

    // 1. LEFT OR RIGHT ANALOG STICK
    if (id === 'lstick' || id === 'rstick') {
      const offset = id === 'lstick' ? lstickOffset : rstickOffset;
      const knobSize = Math.round(scaledSize * 0.44);
      return (
        <div
          key={id}
          role="button"
          tabIndex={0}
          aria-label={cfg.label}
          onPointerDown={(e) => handleStickDown(e, id)}
          onPointerMove={(e) => handleStickMove(e, id)}
          onPointerUp={(e) => handleStickUp(e, id)}
          onPointerCancel={(e) => handleStickUp(e, id)}
          style={{ ...positionStyle, width: scaledSize, height: scaledSize }}
          className={`absolute z-20 rounded-full bg-[#060A18]/55 backdrop-blur-[2px] border border-[#F4F6FC]/35 flex items-center justify-center touch-none select-none transition-shadow ${
            editMode ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
          } ${isPressed ? 'border-[#E6B95C]/85 shadow-[0_0_20px_rgba(230,185,92,0.45)]' : ''} ${editRingClass}`}
        >
          {/* Subtle inner guide ticks */}
          <div className="w-[74%] h-[74%] rounded-full border border-[#F4F6FC]/18 pointer-events-none" />
          <div
            style={{
              width: knobSize,
              height: knobSize,
              transform: `translate(${offset.x}px, ${offset.y}px)`,
            }}
            className={`absolute rounded-full bg-gradient-to-b from-[#2A3966]/90 to-[#0B1228]/95 border ${
              isPressed ? 'border-[#E6B95C]' : 'border-[#F4F6FC]/55'
            } shadow-[0_4px_12px_rgba(0,0,0,0.65)] flex items-center justify-center pointer-events-none transition-transform duration-75`}
          >
            <span className="font-mono-kh text-[10px] font-semibold text-[#F4F6FC]/85">
              {id === 'lstick' ? 'L' : 'R'}
            </span>
          </div>
          {editMode && isSelected && (
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-mono-kh text-[#E6B95C] bg-[#03060F]/90 px-1.5 py-0.5 rounded pointer-events-none">
              {cfg.x.toFixed(0)}%, {cfg.y.toFixed(0)}%
            </span>
          )}
        </div>
      );
    }

    // 2. D-PAD (Command Menu Navigation)
    if (id === 'dpad') {
      const arm = Math.round(scaledSize * 0.34);
      const dirs = [
        { key: 'Atas', style: { top: 0, left: '50%', transform: 'translateX(-50%)', width: arm, height: arm }, arrow: '▲' },
        { key: 'Bawah', style: { bottom: 0, left: '50%', transform: 'translateX(-50%)', width: arm, height: arm }, arrow: '▼' },
        { key: 'Kiri', style: { left: 0, top: '50%', transform: 'translateY(-50%)', width: arm, height: arm }, arrow: '◀' },
        { key: 'Kanan', style: { right: 0, top: '50%', transform: 'translateY(-50%)', width: arm, height: arm }, arrow: '▶' },
      ];
      return (
        <div
          key={id}
          onPointerDown={(e) => handleEditPointerDown(e, id)}
          onPointerMove={handleEditPointerMove}
          onPointerUp={handleEditPointerUp}
          onPointerCancel={handleEditPointerUp}
          style={{ ...positionStyle, width: scaledSize, height: scaledSize }}
          className={`absolute z-20 touch-none select-none rounded-xl ${
            editMode ? 'cursor-grab active:cursor-grabbing bg-[#060A18]/25' : ''
          } ${editRingClass}`}
        >
          {/* Cross center hub */}
          <div
            style={{ width: arm, height: arm }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#060A18]/65 border border-[#F4F6FC]/18 pointer-events-none"
          />
          {dirs.map((d) => {
            const active = dpadDir === d.key;
            return (
              <button
                key={d.key}
                type="button"
                aria-label={`D-Pad ${d.key}`}
                onPointerDown={(e) => handleDpadPress(e, d.key, cfg)}
                onPointerUp={() => setDpadDir(null)}
                onPointerLeave={() => setDpadDir(null)}
                style={d.style}
                className={`absolute rounded-md bg-[#060A18]/68 backdrop-blur-[2px] border flex items-center justify-center text-[9px] transition-colors ${
                  active
                    ? 'border-[#E6B95C] bg-[#E6B95C]/30 text-[#E6B95C]'
                    : 'border-[#F4F6FC]/35 text-[#F4F6FC]/75 hover:border-[#F4F6FC]/60'
                }`}
              >
                {d.arrow}
              </button>
            );
          })}
          {editMode && isSelected && (
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-mono-kh text-[#E6B95C] bg-[#03060F]/90 px-1.5 py-0.5 rounded pointer-events-none">
              {cfg.x.toFixed(0)}%, {cfg.y.toFixed(0)}%
            </span>
          )}
        </div>
      );
    }

    // 3. SHOULDER TRIGGERS (L1, L2, R1, R2)
    if (cfg.group === 'shoulder') {
      const h = Math.round(scaledSize * 0.48);
      const isPrimaryShoulder = id === 'l1' || id === 'r1';
      return (
        <button
          key={id}
          type="button"
          aria-label={cfg.label}
          onPointerDown={(e) => handleButtonDown(e, cfg)}
          onPointerMove={handleEditPointerMove}
          onPointerUp={(e) => handleButtonUp(e, cfg)}
          onPointerCancel={(e) => handleButtonUp(e, cfg)}
          onDoubleClick={() => {
            if (!editMode && id === 'l1') {
              setL1Locked((prev) => !prev);
            }
          }}
          style={{ ...positionStyle, width: scaledSize, height: h }}
          className={`absolute z-20 rounded-xl backdrop-blur-[2px] border flex items-center justify-center gap-1 touch-none select-none transition-transform duration-100 ${
            editMode ? 'cursor-grab active:cursor-grabbing' : 'active:scale-95 cursor-pointer'
          } ${
            isPressed
              ? 'bg-[#E6B95C]/40 border-[#E6B95C] text-[#F4F6FC] shadow-[0_0_16px_rgba(230,185,92,0.55)]'
              : isPrimaryShoulder
              ? 'bg-[#060A18]/68 border-[#E6B95C]/55 text-[#F4F6FC]'
              : 'bg-[#060A18]/58 border-[#F4F6FC]/32 text-[#F4F6FC]/85'
          } ${editRingClass}`}
        >
          <span className="font-mono-kh text-[11px] font-semibold tracking-wide">
            {cfg.shortLabel}
          </span>
          {isPrimaryShoulder && (
            <span className="text-[8px] text-[#E6B95C]/90 hidden sm:inline">
              {id === 'l1' ? 'SHRT' : 'LOCK'}
            </span>
          )}
          {editMode && isSelected && (
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-mono-kh text-[#E6B95C] bg-[#03060F]/90 px-1.5 py-0.5 rounded pointer-events-none">
              {cfg.x.toFixed(0)}%, {cfg.y.toFixed(0)}%
            </span>
          )}
        </button>
      );
    }

    // 4. SYSTEM MICRO BUTTONS (Select / Start)
    if (cfg.group === 'system') {
      const h = Math.round(20 * scale);
      return (
        <button
          key={id}
          type="button"
          aria-label={cfg.label}
          onPointerDown={(e) => handleButtonDown(e, cfg)}
          onPointerMove={handleEditPointerMove}
          onPointerUp={(e) => handleButtonUp(e, cfg)}
          onPointerCancel={(e) => handleButtonUp(e, cfg)}
          style={{ ...positionStyle, width: scaledSize, height: h }}
          className={`absolute z-20 rounded-full backdrop-blur-[2px] border flex items-center justify-center touch-none select-none transition-transform duration-100 ${
            editMode ? 'cursor-grab active:cursor-grabbing' : 'active:scale-95 cursor-pointer'
          } ${
            isPressed
              ? 'bg-[#E6B95C]/40 border-[#E6B95C] text-[#F4F6FC]'
              : 'bg-[#060A18]/62 border-[#F4F6FC]/30 text-[#A3B0D4]'
          } ${editRingClass}`}
        >
          <span className="font-mono-kh text-[8px] font-semibold tracking-wider">
            {cfg.shortLabel}
          </span>
        </button>
      );
    }

    // 5. FACE BUTTONS (△ ○ □ ✕)
    const faceKey = id as 'triangle' | 'circle' | 'square' | 'cross';
    const faceStyle = FACE_COLORS[faceKey];
    return (
      <button
        key={id}
        type="button"
        aria-label={cfg.label}
        onPointerDown={(e) => handleButtonDown(e, cfg)}
        onPointerMove={handleEditPointerMove}
        onPointerUp={(e) => handleButtonUp(e, cfg)}
        onPointerCancel={(e) => handleButtonUp(e, cfg)}
        style={{ ...positionStyle, width: scaledSize, height: scaledSize }}
        className={`absolute z-20 rounded-full backdrop-blur-[2px] border-2 flex flex-col items-center justify-center touch-none select-none transition-transform duration-100 ${
          editMode ? 'cursor-grab active:cursor-grabbing' : 'active:scale-90 cursor-pointer'
        } ${
          isPressed
            ? `${faceStyle.border} ${faceStyle.activeBg} ${faceStyle.text}`
            : `bg-[#060A18]/66 ${faceStyle.border} ${faceStyle.text}`
        } ${editRingClass}`}
      >
        <span className="text-[16px] leading-none font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
          {cfg.shortLabel}
        </span>
        {shortcutsVisible && cfg.shortcutSpell && (
          <span className="text-[7.5px] leading-none font-medium text-[#F4F6FC]/95 mt-0.5 tracking-tight">
            {cfg.shortcutSpell.slice(0, 4)}
          </span>
        )}
        {editMode && isSelected && (
          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-mono-kh text-[#E6B95C] bg-[#03060F]/90 px-1.5 py-0.5 rounded pointer-events-none">
            {cfg.x.toFixed(0)}%, {cfg.y.toFixed(0)}%
          </span>
        )}
      </button>
    );
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handleEditPointerMove}
      onPointerUp={handleEditPointerUp}
      className="relative flex-1 overflow-hidden bg-[#000000] select-none"
    >
      {/* Real Uploaded YouTube Gameplay Screenshot with live 4:3 vs 16:9 framing */}
      <img
        src={activeScene.imageUrl}
        alt={activeScene.label}
        referrerPolicy="no-referrer"
        draggable={false}
        className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none transition-transform duration-300 ${
          aspectRatio === '16:9' ? 'scale-x-[1.28]' : 'scale-x-100'
        }`}
      />

      {/* Ergonomic Thumb-Reach Arcs (Optional Visual Guide) */}
      {showThumbArcs && (
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
          viewBox="0 0 810 374"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 10 374 A 240 240 0 0 1 250 130"
            fill="none"
            stroke="#E6B95C"
            strokeOpacity="0.28"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <path
            d="M 800 374 A 240 240 0 0 0 560 130"
            fill="none"
            stroke="#E6B95C"
            strokeOpacity="0.28"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
        </svg>
      )}

      {/* HUD Exclusion Zones Guide (Mapped from Screenshot) */}
      {showHudZones && (
        <div className="absolute inset-0 pointer-events-none z-10">
          {HUD_EXCLUSION_ZONES.map((zone) => {
            const isCenter = zone.id === 'action-center';
            return (
              <div
                key={zone.id}
                style={{
                  left: `${zone.x}%`,
                  top: `${zone.y}%`,
                  width: `${zone.w}%`,
                  height: `${zone.h}%`,
                }}
                className={`absolute rounded-lg border border-dashed flex items-start justify-start p-1 ${
                  isCenter
                    ? 'border-[#6FB3FF]/45 bg-[#6FB3FF]/6'
                    : 'border-[#F27A82]/65 bg-[#F27A82]/10'
                }`}
              >
                <span
                  className={`text-[8px] font-mono-kh px-1 rounded ${
                    isCenter
                      ? 'bg-[#03060F]/80 text-[#A8D4FF]'
                      : 'bg-[#03060F]/85 text-[#FFA3A9]'
                  }`}
                >
                  {zone.label}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* In-Frame Minimal Top Utility Bar (Centered in Empty Dark Zone) */}
      <div className="absolute top-1.5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 rounded-lg bg-[#060A18]/85 backdrop-blur-md border border-[#1B274D] px-1.5 py-0.5 shadow-lg">
        {GAMEPLAY_SCENES.map((scene) => {
          const active = scene.id === sceneId;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => {
                launcherAudio.playSelect();
                onSceneChange(scene.id);
              }}
              className={`px-1.5 py-0.5 rounded text-[9px] font-medium whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[#E6B95C] text-[#03060F] font-semibold'
                  : 'text-[#A3B0D4] hover:text-[#F4F6FC]'
              }`}
            >
              {scene.shortLabel}
            </button>
          );
        })}
        <span className="w-px h-3 bg-[#1B274D] mx-0.5" aria-hidden="true" />
        <button
          type="button"
          onClick={() => {
            launcherAudio.playToggle();
            onToggleEditMode(!editMode);
          }}
          className={`px-1.5 py-0.5 rounded text-[9px] font-medium whitespace-nowrap flex items-center gap-1 transition-colors ${
            editMode
              ? 'bg-[#4E3A7E] text-[#F4F6FC]'
              : 'text-[#A3B0D4] hover:text-[#F4F6FC]'
          }`}
          title="Geser posisi tombol langsung"
        >
          <Move className="w-2.5 h-2.5" />
          <span>{editMode ? 'Selesai' : 'Edit'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            launcherAudio.playToggle();
            onToggleShowHudZones();
          }}
          className={`px-1 py-0.5 rounded text-[9px] transition-colors ${
            showHudZones ? 'text-[#F27A82]' : 'text-[#A3B0D4] hover:text-[#F4F6FC]'
          }`}
          title="Tampilkan batas aman HUD"
          aria-label="Toggle HUD safe zones"
        >
          {showHudZones ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
        </button>
        <span className="w-px h-3 bg-[#1B274D] mx-0.5" aria-hidden="true" />
        <button
          type="button"
          onClick={() => {
            launcherAudio.playSelect();
            onOpenInGameSettings();
          }}
          className="px-2 py-0.5 rounded bg-[#E6B95C] text-[#03060F] text-[9px] font-bold whitespace-nowrap flex items-center gap-1 hover:bg-[#F0CA74] transition-colors"
          title="Buka Settings saat bermain"
        >
          <Settings className="w-2.5 h-2.5" />
          <span>Settings</span>
        </button>
      </div>

      {/* Render All Virtual PS2 Controls when enabled */}
      {virtualPadEnabled && PAD_BUTTON_ORDER.map((id) => renderControl(id))}

      {/* Subtle Bottom Center Live Input / Edit Readout */}
      <div className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 z-30 max-w-[340px] truncate rounded-md bg-[#03060F]/80 backdrop-blur-sm border border-[#1B274D]/80 px-2.5 py-0.5 text-[9.5px] font-mono-kh text-[#F4F6FC]/90">
        {!virtualPadEnabled
          ? `VirtualPad Mati · ${resolutionScale}x ${rendererBackend.toUpperCase()} · ${aspectRatio}`
          : activeFeedback}
      </div>
    </div>
  );
};
