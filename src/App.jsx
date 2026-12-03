import React, { useState, useEffect } from 'react';
import LanguageScreen from './components/LanguageScreen';
import MainMenuScreen from './components/MainMenuScreen';
import MapScreen from './components/MapScreen';
import ChallengeScreen from './components/ChallengeScreen';
import GameScreen from './components/GameScreen';
import { VictoryModal, SettingsModal, VipModal, DailyModal, ToolShopModal } from './components/Modals';
import { ALL_100_LEVELS, CHALLENGE_LEVELS, getDailyLevel } from './data/levels';
import { sound } from './utils/sound';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { ScreenOrientation } from '@capacitor/screen-orientation';
import { SplashScreen } from '@capacitor/splash-screen';
import './App.css';

export default function App() {
  // Persistence & Initial State
  const [hasChosenLang, setHasChosenLang] = useState(() => {
    return !!localStorage.getItem('arrow_escape_has_lang');
  });

  const [currentLang, setCurrentLang] = useState(() => {
    return localStorage.getItem('arrow_escape_lang') || 'en';
  });

  // Default to Level 2 active (matching Screenshot 3 where Level 1 is completed and Level 2 is ready!)
  const [maxUnlockedLevel, setMaxUnlockedLevel] = useState(() => {
    const saved = localStorage.getItem('arrow_escape_max_level');
    return saved ? parseInt(saved, 10) : 2;
  });

  const [coins, setCoins] = useState(() => {
    const saved = localStorage.getItem('arrow_escape_coins');
    return saved ? parseInt(saved, 10) : 150;
  });

  // Persistent tool inventory (hints, rulers, erasers, wands)
  const [toolInventory, setToolInventory] = useState(() => {
    try {
      const saved = localStorage.getItem('arrow_escape_tools');
      return saved ? JSON.parse(saved) : { hint: 1, ruler: 1, eraser: 0, wand: 0 };
    } catch {
      return { hint: 1, ruler: 1, eraser: 0, wand: 0 };
    }
  });

  const [challengeProgress, setChallengeProgress] = useState(() => {
    try {
      const saved = localStorage.getItem('arrow_escape_challenge_prog');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Current active screen: 'language', 'menu', 'map', 'challenge', 'game'
  const [currentScreen, setCurrentScreen] = useState(() => {
    const hasChosen = localStorage.getItem('arrow_escape_has_lang');
    return hasChosen ? 'menu' : 'language';
  });

  // Level data for game arena
  const [activeLevelData, setActiveLevelData] = useState(null);
  const [isChallengeMode, setIsChallengeMode] = useState(false);
  const [activeChallengeInfo, setActiveChallengeInfo] = useState(null);

  // Settings
  const [soundOn, setSoundOn] = useState(true);
  const [vibrationOn, setVibrationOn] = useState(true);

  // Modals
  const [showSettings, setShowSettings] = useState(false);
  const [showVip, setShowVip] = useState(false);
  const [showDaily, setShowDaily] = useState(false);
  const [showShop, setShowShop] = useState(false);
  const [focusShopTool, setFocusShopTool] = useState(null);
  const [victoryState, setVictoryState] = useState(null); // { levelNum, stars, rewardCoins, isChallenge, challengeTier }


  // Sound sync
  useEffect(() => {
    sound.enabled = soundOn;
  }, [soundOn]);

  useEffect(() => {
    sound.vibrationEnabled = vibrationOn;
  }, [vibrationOn]);

  // Native Platform Initialization (Orientation, Status Bar, Splash Screen)
  useEffect(() => {
    const initNativeFeatures = async () => {
      try {
        await ScreenOrientation.lock({ orientation: 'portrait' }).catch(() => {});
      } catch {}

      try {
        await StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
        await StatusBar.setBackgroundColor({ color: '#FBF6EB' }).catch(() => {});
        await StatusBar.setOverlaysWebView({ overlay: false }).catch(() => {});
      } catch {}

      try {
        await SplashScreen.hide().catch(() => {});
      } catch {}
    };

    initNativeFeatures();
  }, []);

  // Native Android Back Button & App State Listeners
  useEffect(() => {
    let backHandle = null;
    let stateHandle = null;

    const setupAppListeners = async () => {
      try {
        backHandle = await CapApp.addListener('backButton', () => {
          if (showShop) {
            setShowShop(false);
            setFocusShopTool(null);
            return;
          }
          if (showSettings) {
            setShowSettings(false);
            return;
          }
          if (showVip) {
            setShowVip(false);
            return;
          }
          if (showDaily) {
            setShowDaily(false);
            return;
          }

          if (victoryState) {
            setVictoryState(null);
            setCurrentScreen(isChallengeMode ? 'challenge' : 'map');
            return;
          }

          if (currentScreen === 'game') {
            setCurrentScreen(isChallengeMode ? 'challenge' : 'map');
            return;
          }

          if (currentScreen === 'map' || currentScreen === 'challenge') {
            setCurrentScreen('menu');
            return;
          }

          if (currentScreen === 'language' && hasChosenLang) {
            setCurrentScreen('menu');
            return;
          }

          if (currentScreen === 'menu') {
            CapApp.exitApp();
          }
        });

        stateHandle = await CapApp.addListener('appStateChange', ({ isActive }) => {
          if (!isActive) {
            if (sound.ctx && sound.ctx.state === 'running') {
              sound.ctx.suspend().catch(() => {});
            }
          } else {
            if (sound.ctx && sound.ctx.state === 'suspended' && sound.enabled) {
              sound.ctx.resume().catch(() => {});
            }
          }
        });
      } catch {
        // Not running in Capacitor native context
      }
    };

    setupAppListeners();

    return () => {
      if (backHandle && backHandle.remove) backHandle.remove();
      if (stateHandle && stateHandle.remove) stateHandle.remove();
    };
  }, [currentScreen, showShop, showSettings, showVip, showDaily, victoryState, isChallengeMode, hasChosenLang]);

  // Handle language confirmation
  const handleConfirmLanguage = (langId) => {
    setCurrentLang(langId);
    setHasChosenLang(true);
    localStorage.setItem('arrow_escape_lang', langId);
    localStorage.setItem('arrow_escape_has_lang', 'true');
    setCurrentScreen('menu');
  };

  // Launch Regular Game Level (1 - 100)
  const handleStartRegularLevel = (levelNum) => {
    const lvl = ALL_100_LEVELS.find((l) => l.id === levelNum) || ALL_100_LEVELS[0];
    setActiveLevelData(lvl);
    setIsChallengeMode(false);
    setActiveChallengeInfo(null);
    setCurrentScreen('game');
  };

  // Launch Challenge Level
  const handleStartChallenge = (tier, levelNum) => {
    const tierLevels = CHALLENGE_LEVELS[tier] || CHALLENGE_LEVELS.easy;
    const lvl = tierLevels[levelNum - 1] || tierLevels[0];
    setActiveLevelData(lvl);
    setIsChallengeMode(true);
    setActiveChallengeInfo({ tier, levelNum });
    setCurrentScreen('game');
  };

  // Launch Daily Level
  const handleStartDaily = () => {
    setShowDaily(false);
    const dailyLvl = getDailyLevel();
    setActiveLevelData(dailyLvl);
    setIsChallengeMode(false);
    setActiveChallengeInfo({ isDaily: true });
    setCurrentScreen('game');
  };

  // Tool Shop Open & Purchase handlers
  const handleOpenShop = (toolKey = null) => {
    setFocusShopTool(toolKey);
    setShowShop(true);
  };

  const handleBuyTool = (toolKey, quantity, price) => {
    setCoins((c) => {
      const next = Math.max(0, c - price);
      localStorage.setItem('arrow_escape_coins', next.toString());
      return next;
    });
    setToolInventory((inv) => {
      const next = {
        ...inv,
        [toolKey]: (inv[toolKey] || 0) + quantity
      };
      localStorage.setItem('arrow_escape_tools', JSON.stringify(next));
      return next;
    });
  };

  const handleUseTool = (toolKey) => {
    setToolInventory((inv) => {
      const current = inv[toolKey] || 0;
      if (current <= 0) return inv;
      const next = {
        ...inv,
        [toolKey]: current - 1
      };
      localStorage.setItem('arrow_escape_tools', JSON.stringify(next));
      return next;
    });
  };

  // Handle level completion with Challenge mode coin reward boost
  const handleLevelComplete = (levelId, livesRemaining) => {
    const stars = livesRemaining >= 3 ? 3 : livesRemaining === 2 ? 2 : 1;
    let earnedCoins = 30; // base regular level reward

    if (isChallengeMode && activeChallengeInfo) {
      if (activeChallengeInfo.tier === 'hard') earnedCoins = 350;
      else if (activeChallengeInfo.tier === 'medium') earnedCoins = 200;
      else earnedCoins = 100; // easy challenge reward
    } else if (activeChallengeInfo?.isDaily) {
      earnedCoins = 150;
    }

    setCoins((c) => {
      const next = c + earnedCoins;
      localStorage.setItem('arrow_escape_coins', next.toString());
      return next;
    });

    if (isChallengeMode && activeChallengeInfo) {
      const key = `${activeChallengeInfo.tier}_${activeChallengeInfo.levelNum}`;
      const nextProg = { ...challengeProgress, [key]: true };
      setChallengeProgress(nextProg);
      localStorage.setItem('arrow_escape_challenge_prog', JSON.stringify(nextProg));
    } else if (!activeChallengeInfo?.isDaily) {
      if (levelId >= maxUnlockedLevel && maxUnlockedLevel < 100) {
        const nextMax = levelId + 1;
        setMaxUnlockedLevel(nextMax);
        localStorage.setItem('arrow_escape_max_level', nextMax.toString());
      }
    }

    setVictoryState({
      levelNum: levelId,
      stars,
      rewardCoins: earnedCoins,
      isChallenge: isChallengeMode,
      challengeTier: activeChallengeInfo?.tier
    });
  };

  // Victory: Next Level
  const handleVictoryNext = () => {
    setVictoryState(null);
    if (isChallengeMode && activeChallengeInfo) {
      if (activeChallengeInfo.levelNum < 10) {
        handleStartChallenge(activeChallengeInfo.tier, activeChallengeInfo.levelNum + 1);
      } else {
        setCurrentScreen('challenge');
      }
    } else {
      const nextId = (activeLevelData?.id || 1) + 1;
      if (nextId <= 100) {
        handleStartRegularLevel(nextId);
      } else {
        setCurrentScreen('map');
      }
    }
  };

  // Victory: Retry Level
  const handleVictoryRetry = () => {
    setVictoryState(null);
    if (isChallengeMode && activeChallengeInfo) {
      handleStartChallenge(activeChallengeInfo.tier, activeChallengeInfo.levelNum);
    } else {
      handleStartRegularLevel(activeLevelData?.id || 1);
    }
  };

  return (
    <div className="app-root fullscreen-app">
      <div className="app-content-wrapper">
        {/* SCREEN 1: Language Selection */}
          {currentScreen === 'language' && (
            <LanguageScreen
              currentLang={currentLang}
              onSelectLanguage={setCurrentLang}
              onConfirm={handleConfirmLanguage}
            />
          )}

          {/* SCREEN 2: Main Menu */}
          {currentScreen === 'menu' && (
            <MainMenuScreen
              currentLang={currentLang}
              coins={coins}
              onNavigate={(dest) => {
                if (dest === 'daily') setShowDaily(true);
                else setCurrentScreen(dest);
              }}
              onOpenSettings={() => setShowSettings(true)}
              onOpenVip={() => setShowVip(true)}
              onOpenShop={() => handleOpenShop()}
            />
          )}

          {/* SCREEN 3: 100-Level Map */}
          {currentScreen === 'map' && (
            <MapScreen
              currentLang={currentLang}
              coins={coins}
              maxUnlockedLevel={maxUnlockedLevel}
              onSelectLevel={handleStartRegularLevel}
              onOpenShop={() => handleOpenShop()}
              onBack={() => setCurrentScreen('menu')}
            />
          )}

          {/* SCREEN 4: Challenge Mode */}
          {currentScreen === 'challenge' && (
            <ChallengeScreen
              currentLang={currentLang}
              coins={coins}
              challengeProgress={challengeProgress}
              onSelectChallenge={handleStartChallenge}
              onOpenShop={() => handleOpenShop()}
              onBack={() => setCurrentScreen('menu')}
            />
          )}

          {/* SCREEN 5: Puzzle Game Arena */}
          {currentScreen === 'game' && activeLevelData && (
            <GameScreen
              currentLang={currentLang}
              levelData={activeLevelData}
              coins={coins}
              toolInventory={toolInventory}
              onUseTool={handleUseTool}
              onOpenShop={handleOpenShop}
              onBack={() => setCurrentScreen(isChallengeMode ? 'challenge' : 'map')}
              onLevelComplete={handleLevelComplete}
              onOpenSettings={() => setShowSettings(true)}
            />
          )}

          {/* Modals */}
          {victoryState && (
            <VictoryModal
              currentLang={currentLang}
              levelNum={victoryState.levelNum}
              stars={victoryState.stars}
              rewardCoins={victoryState.rewardCoins}
              isChallenge={victoryState.isChallenge}
              challengeTier={victoryState.challengeTier}
              onNextLevel={handleVictoryNext}
              onRetry={handleVictoryRetry}
            />
          )}

          {/* Tool Shop Modal */}
          {showShop && (
            <ToolShopModal
              currentLang={currentLang}
              coins={coins}
              toolInventory={toolInventory}
              onBuyTool={handleBuyTool}
              onClose={() => {
                setShowShop(false);
                setFocusShopTool(null);
              }}
              focusTool={focusShopTool}
            />
          )}

          {showSettings && (
            <SettingsModal
              currentLang={currentLang}
              soundEnabled={soundOn}
              vibrationEnabled={vibrationOn}
              onToggleSound={() => setSoundOn(!soundOn)}
              onToggleVibration={() => setVibrationOn(!vibrationOn)}
              onChangeLanguage={() => {
                setShowSettings(false);
                setCurrentScreen('language');
              }}
              onClose={() => setShowSettings(false)}
            />
          )}

          {showVip && (
            <VipModal
              currentLang={currentLang}
              onClose={() => setShowVip(false)}
            />
          )}

          {showDaily && (
            <DailyModal
              currentLang={currentLang}
              onPlayDaily={handleStartDaily}
              onClose={() => setShowDaily(false)}
            />
          )}
      </div>
    </div>
  );
}
