import React, { useEffect, useState } from 'react';
import {
  DEFAULT_PLAY_SETTINGS,
  VerifiedPlaySettings,
} from '../../data/finalMixDesignSystem';
import {
  clonePresetButtons,
  GameplaySceneId,
  PAD_PRESETS,
  PadButtonConfig,
  PadButtonId,
  PadPresetId,
} from '../../data/virtualPadLayouts';
import {
  AndroidLauncherPrototype,
  AndroidScreen,
} from './AndroidLauncherPrototype';
import {
  DeliverableSection,
  DesignDeliverablesPanel,
} from './DesignDeliverablesPanel';

const STORAGE_KEY = 'fm_ps2_launcher_prefs_v1';
const PAD_STORAGE_KEY = 'fm_ps2_virtualpad_layout_v1';

interface SavedPadState {
  presetId: PadPresetId;
  buttons: Record<PadButtonId, PadButtonConfig>;
  scale: number;
  showRightStick: boolean;
}

const getDefaultPadState = (): SavedPadState => ({
  presetId: 'combat-pillarbox',
  buttons: clonePresetButtons('combat-pillarbox'),
  scale: 1,
  showRightStick: true,
});

export const FinalMixWorkspace: React.FC = () => {
  const [phoneScreen, setPhoneScreen] = useState<AndroidScreen>('gameplay');
  const [deliverableSection, setDeliverableSection] = useState<DeliverableSection>('controls');
  const [soraImageUrl, setSoraImageUrl] = useState<string | null>(null);

  const [padScene, setPadScene] = useState<GameplaySceneId>('limit-form');
  const [selectedPadButtonId, setSelectedPadButtonId] = useState<PadButtonId>('l1');
  const [padEditMode, setPadEditMode] = useState(false);
  const [showHudZones, setShowHudZones] = useState(true);
  const [showThumbArcs, setShowThumbArcs] = useState(false);

  const [settings, setSettings] = useState<VerifiedPlaySettings>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_PLAY_SETTINGS, ...JSON.parse(raw) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PLAY_SETTINGS;
  });

  const [padState, setPadState] = useState<SavedPadState>(() => {
    try {
      const raw = localStorage.getItem(PAD_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedPadState>;
        if (parsed.presetId && PAD_PRESETS[parsed.presetId] && parsed.buttons) {
          return {
            presetId: parsed.presetId,
            buttons: {
              ...clonePresetButtons(parsed.presetId),
              ...parsed.buttons,
            },
            scale: typeof parsed.scale === 'number' ? parsed.scale : 1,
            showRightStick: typeof parsed.showRightStick === 'boolean' ? parsed.showRightStick : true,
          };
        }
      }
    } catch {
      // ignore storage errors
    }
    return getDefaultPadState();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore storage errors
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(PAD_STORAGE_KEY, JSON.stringify(padState));
    } catch {
      // ignore storage errors
    }
  }, [padState]);

  const handleUpdateSettings = <K extends keyof VerifiedPlaySettings>(
    key: K,
    value: VerifiedPlaySettings[K]
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetSettings = () => {
    setSettings(DEFAULT_PLAY_SETTINGS);
  };

  const handleSelectPadPreset = (presetId: PadPresetId) => {
    setPadState((prev) => ({
      ...prev,
      presetId,
      buttons: clonePresetButtons(presetId),
    }));
  };

  const handleMovePadButton = (id: PadButtonId, x: number, y: number) => {
    setPadState((prev) => ({
      ...prev,
      buttons: {
        ...prev.buttons,
        [id]: { ...prev.buttons[id], x, y },
      },
    }));
  };

  const handleUpdatePadButton = (id: PadButtonId, patch: Partial<PadButtonConfig>) => {
    setPadState((prev) => ({
      ...prev,
      buttons: {
        ...prev.buttons,
        [id]: { ...prev.buttons[id], ...patch },
      },
    }));
  };

  const handleResetPadLayout = () => {
    setPadState((prev) => ({
      ...prev,
      buttons: clonePresetButtons(prev.presetId),
      scale: 1,
    }));
  };

  const handleUploadSoraImage = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSoraImageUrl(reader.result);
        setPhoneScreen('launcher');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClearSoraImage = () => {
    setSoraImageUrl(null);
  };

  const handleScreenChange = (nextScreen: AndroidScreen) => {
    setPhoneScreen(nextScreen);
    setDeliverableSection(nextScreen === 'gameplay' ? 'controls' : nextScreen);
  };

  return (
    <div className="min-h-screen bg-[#03060F] text-[#F4F6FC] font-sans-kh">
      <div className="max-w-6xl mx-auto px-6 py-8 space-y-10">
        {/* Top Stage: Flat Landscape Android Prototype */}
        <AndroidLauncherPrototype
          screen={phoneScreen}
          onScreenChange={handleScreenChange}
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          onResetSettings={handleResetSettings}
          soraImageUrl={soraImageUrl}
          onUploadSoraImage={handleUploadSoraImage}
          onClearSoraImage={handleClearSoraImage}
          padScene={padScene}
          onPadSceneChange={setPadScene}
          padButtons={padState.buttons}
          onMovePadButton={handleMovePadButton}
          selectedPadButtonId={selectedPadButtonId}
          onSelectPadButton={setSelectedPadButtonId}
          padEditMode={padEditMode}
          onTogglePadEditMode={setPadEditMode}
          showHudZones={showHudZones}
          onToggleShowHudZones={() => setShowHudZones((v) => !v)}
          showThumbArcs={showThumbArcs}
          showRightStick={padState.showRightStick}
          padScale={padState.scale}
        />

        {/* Bottom Section: Deliverables & Interactive Pad Customizer */}
        <DesignDeliverablesPanel
          activeSection={deliverableSection}
          onSelectSection={setDeliverableSection}
          onFocusPhoneScreen={(s) => setPhoneScreen(s)}
          soraImageUrl={soraImageUrl}
          onUploadSoraImage={handleUploadSoraImage}
          onClearSoraImage={handleClearSoraImage}
          padPresetId={padState.presetId}
          onSelectPadPreset={handleSelectPadPreset}
          padSceneId={padScene}
          onSelectPadScene={setPadScene}
          padButtons={padState.buttons}
          selectedPadButtonId={selectedPadButtonId}
          onSelectPadButton={setSelectedPadButtonId}
          onUpdatePadButton={handleUpdatePadButton}
          onResetPadLayout={handleResetPadLayout}
          padEditMode={padEditMode}
          onTogglePadEditMode={setPadEditMode}
          showHudZones={showHudZones}
          onToggleShowHudZones={() => setShowHudZones((v) => !v)}
          showThumbArcs={showThumbArcs}
          onToggleShowThumbArcs={() => setShowThumbArcs((v) => !v)}
          showRightStick={padState.showRightStick}
          onToggleShowRightStick={() =>
            setPadState((prev) => ({ ...prev, showRightStick: !prev.showRightStick }))
          }
          padOpacity={settings.virtualPadOpacity}
          onPadOpacityChange={(v) => handleUpdateSettings('virtualPadOpacity', v)}
          padScale={padState.scale}
          onPadScaleChange={(v) => setPadState((prev) => ({ ...prev, scale: v }))}
        />
      </div>
    </div>
  );
};
