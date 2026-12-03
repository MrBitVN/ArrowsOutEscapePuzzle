import React, { useState, useEffect, useRef } from 'react';
import { BackIcon, GearIcon, HeartIcon, LightbulbIcon, EraserIcon, MagicWandIcon, RulerIcon, CoinIcon, ShopIcon } from './Icons';
import { TRANSLATIONS } from '../utils/i18n';
import { sound } from '../utils/sound';
import { checkArrowEscape, findHint, getArrowTrajectory, CANVAS_SIZE } from '../utils/puzzleEngine';
import confetti from 'canvas-confetti';

export default function GameScreen({
  currentLang,
  levelData,
  coins = 0,
  toolInventory = { hint: 0, ruler: 0, eraser: 0, wand: 0 },
  onUseTool = () => {},
  onOpenShop = () => {},
  onBack,
  onLevelComplete,
  onOpenSettings
}) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  // Active power-up counts derived from player inventory
  const hintsLeft = toolInventory?.hint || 0;
  const erasersLeft = toolInventory?.eraser || 0;
  const wandsLeft = toolInventory?.wand || 0;
  const rulersLeft = toolInventory?.ruler || 0;

  // Game state
  const [arrows, setArrows] = useState([]);
  const [walls, setWalls] = useState([]);
  const [rotatableGates, setRotatableGates] = useState([]);
  const [lives, setLives] = useState(3);
  const [isWon, setIsWon] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  const [activeHintArrowId, setActiveHintArrowId] = useState(null);
  const [isEraserMode, setIsEraserMode] = useState(false);
  const [showLaserGuides, setShowLaserGuides] = useState(false);

  // Transient animation states
  const [escapingArrowId, setEscapingArrowId] = useState(null);
  const [bumpingArrowId, setBumpingArrowId] = useState(null);
  const [animatingEscapeDir, setAnimatingEscapeDir] = useState(null);

  // Load level data
  const totalLives = levelData?.lives || 3;

  useEffect(() => {
    if (levelData) {
      // Deep clone arrows, walls and rotatable gates
      setArrows(JSON.parse(JSON.stringify(levelData.arrows || [])));
      setWalls(JSON.parse(JSON.stringify(levelData.walls || [])));
      setRotatableGates(JSON.parse(JSON.stringify(levelData.rotatableGates || [])));
      setLives(levelData.lives || 3);
      setIsWon(false);
      setIsGameOver(false);
      setActiveHintArrowId(null);
      setIsEraserMode(false);
      setShowLaserGuides(false);
      setEscapingArrowId(null);
      setBumpingArrowId(null);
    }
  }, [levelData]);

  // Rotate a 360-deg Deflector Gate by 90 degrees
  const handleRotateGate = (gateId) => {
    if (isWon || isGameOver || escapingArrowId) return;
    sound.playGateRotate();
    if (showLaserGuides) setShowLaserGuides(false);
    setRotatableGates((prev) =>
      prev.map((g) => {
        if (g.id !== gateId) return g;
        const nextAngle = (g.angle + 90) % 360;
        const nextDir = { 0: 'up', 90: 'right', 180: 'down', 270: 'left' }[nextAngle] || 'right';
        return { ...g, angle: nextAngle, deflectDir: nextDir };
      })
    );
  };

  // Handle arrow click
  const handleArrowClick = (arrow) => {
    if (isWon || isGameOver || escapingArrowId) return;

    // 1. Immediately turn off ruler guide on any move ("chỉ nhìn được 1 lần lúc di chuyển là mất ngay")
    if (showLaserGuides) {
      setShowLaserGuides(false);
    }

    // 2. If in Eraser Mode, erase this arrow!
    if (isEraserMode) {
      sound.playPowerUp();
      setArrows((prev) => prev.filter((a) => a.id !== arrow.id));
      setIsEraserMode(false);
      checkWinCondition(arrows.filter((a) => a.id !== arrow.id));
      return;
    }

    // 3. Normal move: check collision & rotatable deflector gates
    const escapeResult = checkArrowEscape(arrow, arrows, walls, rotatableGates);

    if (escapeResult.canEscape) {
      // Escape Success! If deflected, play deflection effect & sound
      if (escapeResult.isDeflected) {
        sound.playDeflect();
        try {
          confetti({
            particleCount: 25,
            spread: 50,
            origin: {
              x: escapeResult.deflectorPoint.x / CANVAS_SIZE,
              y: (escapeResult.deflectorPoint.y / CANVAS_SIZE) * 0.6 + 0.2
            },
            colors: ['#38BDF8', '#818CF8', '#FFFFFF']
          });
        } catch (e) {
          // ignore
        }
      } else {
        sound.playArrowEscape();
      }

      setEscapingArrowId(arrow.id);
      setAnimatingEscapeDir(escapeResult.deflectDir || arrow.dir);
      setActiveHintArrowId(null);

      // Animate slide-out and remove
      setTimeout(() => {
        setArrows((prev) => {
          const next = prev.filter((a) => a.id !== arrow.id);
          checkWinCondition(next);
          return next;
        });
        setEscapingArrowId(null);
        setAnimatingEscapeDir(null);
      }, 350);
    } else {
      // Arrow is blocked. Check if colliding with a breakable gate!
      const hitWall = escapeResult.blocker === 'wall' ? escapeResult.blockerObj : null;
      const isBreakableGate = hitWall && hitWall.isBreakable && (hitWall.hp || 0) > 0;

      if (isBreakableGate) {
        if (hitWall.hp === 2) {
          // 1st hit on gate: loses 1 life, gate cracks to hp: 1!
          sound.playGateCrack();
          setBumpingArrowId(arrow.id);
          setTimeout(() => setBumpingArrowId(null), 250);

          const nextLives = lives - 1;
          setLives(nextLives);

          setWalls((prev) =>
            prev.map((w) => (w.id === hitWall.id ? { ...w, hp: 1 } : w))
          );

          if (nextLives <= 0) {
            setTimeout(() => {
              sound.playGameOver();
              setIsGameOver(true);
            }, 350);
          }
        } else {
          // 2nd hit on gate: gate shatters and is removed!
          sound.playGateShatter();
          const gateCenterX = (hitWall.x1 + hitWall.x2) / 2;
          const gateCenterY = (hitWall.y1 + hitWall.y2) / 2;
          try {
            confetti({
              particleCount: 40,
              spread: 60,
              origin: {
                x: gateCenterX / CANVAS_SIZE,
                y: (gateCenterY / CANVAS_SIZE) * 0.6 + 0.2
              },
              colors: ['#F97316', '#EF4444', '#FBBF24', '#FFFFFF']
            });
          } catch (e) {
            // ignore
          }

          const nextWalls = walls.filter((w) => w.id !== hitWall.id);
          setWalls(nextWalls);

          // Arrow smashes through the shattered gate!
          const afterBreakEscape = checkArrowEscape(arrow, arrows, nextWalls);
          if (afterBreakEscape.canEscape) {
            sound.playArrowEscape();
            setEscapingArrowId(arrow.id);
            setAnimatingEscapeDir(arrow.dir);
            setActiveHintArrowId(null);

            setTimeout(() => {
              setArrows((prev) => {
                const next = prev.filter((a) => a.id !== arrow.id);
                checkWinCondition(next);
                return next;
              });
              setEscapingArrowId(null);
              setAnimatingEscapeDir(null);
            }, 350);
          } else {
            setBumpingArrowId(arrow.id);
            setTimeout(() => setBumpingArrowId(null), 250);
          }
        }
      } else {
        // Normal blocked move: bump, vibrate, lose 1 heart
        sound.playArrowBlocked();
        setBumpingArrowId(arrow.id);

        setTimeout(() => {
          setBumpingArrowId(null);
        }, 300);

        const nextLives = lives - 1;
        setLives(nextLives);

        if (nextLives <= 0) {
          setTimeout(() => {
            sound.playGameOver();
            setIsGameOver(true);
          }, 350);
        }
      }
    }
  };

  const checkWinCondition = (remainingArrows) => {
    if (remainingArrows.length === 0) {
      setIsWon(true);
      sound.playWin();
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore
      }
      setTimeout(() => {
        onLevelComplete(levelData.id, lives);
      }, 1000);
    }
  };

  // Booster 1: Hint (Lightbulb)
  const handleUseHint = () => {
    if (hintsLeft <= 0) {
      sound.playTap();
      onOpenShop('hint');
      return;
    }
    if (arrows.length === 0) return;
    sound.playPowerUp();
    onUseTool('hint');

    const safeArrow = findHint(arrows, walls, rotatableGates);
    if (safeArrow) {
      setActiveHintArrowId(safeArrow.id);
    }
  };

  // Booster 2: Eraser
  const handleUseEraser = () => {
    if (erasersLeft <= 0 && !isEraserMode) {
      sound.playTap();
      onOpenShop('eraser');
      return;
    }
    sound.playPowerUp();
    if (!isEraserMode) {
      onUseTool('eraser');
      setIsEraserMode(true);
    } else {
      setIsEraserMode(false);
    }
  };

  // Booster 3: Magic Wand (Auto-escape 1 arrow magically)
  const handleUseWand = () => {
    if (wandsLeft <= 0) {
      sound.playTap();
      onOpenShop('wand');
      return;
    }
    if (arrows.length === 0 || escapingArrowId) return;
    sound.playPowerUp();
    onUseTool('wand');

    const target = arrows[0];
    setEscapingArrowId(target.id);
    setAnimatingEscapeDir(target.dir);

    setTimeout(() => {
      setArrows((prev) => {
        const next = prev.filter((a) => a.id !== target.id);
        checkWinCondition(next);
        return next;
      });
      setEscapingArrowId(null);
    }, 400);
  };

  // Booster 4: Ruler (Laser Trajectory Guide)
  const handleUseRuler = () => {
    if (rulersLeft <= 0 && !showLaserGuides) {
      sound.playTap();
      onOpenShop('ruler');
      return;
    }
    sound.playPowerUp();
    if (!showLaserGuides) {
      onUseTool('ruler');
      setShowLaserGuides(true);
    } else {
      setShowLaserGuides(false);
    }
  };

  // Render Arrow SVG element
  const renderArrow = (arrow) => {
    const isEscaping = escapingArrowId === arrow.id;
    const isBumping = bumpingArrowId === arrow.id;
    const isHinted = activeHintArrowId === arrow.id;

    // Movement transform for escaping or bumping
    let transformStyle = '';
    if (isEscaping) {
      const dist = 500;
      const dx = arrow.dir === 'left' ? -dist : arrow.dir === 'right' ? dist : 0;
      const dy = arrow.dir === 'up' ? -dist : arrow.dir === 'down' ? dist : 0;
      transformStyle = `translate(${dx}px, ${dy}px) scale(0.9)`;
    } else if (isBumping) {
      const bumpDist = 12;
      const dx = arrow.dir === 'left' ? -bumpDist : arrow.dir === 'right' ? bumpDist : 0;
      const dy = arrow.dir === 'up' ? -bumpDist : arrow.dir === 'down' ? bumpDist : 0;
      transformStyle = `translate(${dx}px, ${dy}px)`;
    }

    // Determine path points
    let pathD = '';
    let headX = 0;
    let headY = 0;

    if (arrow.type === 'bent' && arrow.points) {
      pathD = `M ${arrow.points.map((p) => `${p.x} ${p.y}`).join(' L ')}`;
      const last = arrow.points[arrow.points.length - 1];
      headX = last.x;
      headY = last.y;
    } else {
      pathD = `M ${arrow.startX} ${arrow.startY} L ${arrow.endX} ${arrow.endY}`;
      headX = arrow.endX;
      headY = arrow.endY;
    }

    // Arrowhead coordinates (triangle)
    const headSize = 10;
    let trianglePoints = '';
    if (arrow.dir === 'up') {
      trianglePoints = `${headX},${headY - headSize} ${headX - 6},${headY + 2} ${headX + 6},${headY + 2}`;
    } else if (arrow.dir === 'down') {
      trianglePoints = `${headX},${headY + headSize} ${headX - 6},${headY - 2} ${headX + 6},${headY - 2}`;
    } else if (arrow.dir === 'left') {
      trianglePoints = `${headX - headSize},${headY} ${headX + 2},${headY - 6} ${headX + 2},${headY + 6}`;
    } else if (arrow.dir === 'right') {
      trianglePoints = `${headX + headSize},${headY} ${headX - 2},${headY - 6} ${headX - 2},${headY + 6}`;
    }

    // Laser preview line if ruler is active
    const laser = showLaserGuides ? getArrowTrajectory(arrow, arrows, walls, rotatableGates) : null;

    return (
      <g
        key={arrow.id}
        className={`arrow-group ${isHinted ? 'arrow-hinted' : ''} ${isBumping ? 'arrow-bumping' : ''} ${isEscaping ? 'arrow-escaping' : ''}`}
        style={{
          transform: transformStyle,
          transition: isEscaping
            ? 'transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)'
            : isBumping
            ? 'transform 0.1s ease-in-out'
            : 'transform 0.2s ease',
          cursor: isEraserMode ? 'crosshair' : 'pointer'
        }}
        onClick={() => handleArrowClick(arrow)}
      >
        {/* Laser Ruler trajectory guide (with deflection support) */}
        {laser && (
          <>
            <line
              x1={laser.startX}
              y1={laser.startY}
              x2={laser.endX}
              y2={laser.endY}
              stroke={laser.isDeflected ? '#38BDF8' : (laser.canEscape ? '#22C55E' : '#EF4444')}
              strokeWidth="2.5"
              strokeDasharray="4 4"
              opacity="0.85"
            />
            {laser.isDeflected && (
              <line
                x1={laser.deflectedStartX}
                y1={laser.deflectedStartY}
                x2={laser.deflectedEndX}
                y2={laser.deflectedEndY}
                stroke={laser.canEscape ? '#22C55E' : '#EF4444'}
                strokeWidth="2.5"
                strokeDasharray="4 4"
                opacity="0.85"
              />
            )}
          </>
        )}

        {/* Hint pulse circle */}
        {isHinted && (
          <circle
            cx={headX}
            cy={headY}
            r="20"
            fill="rgba(234, 179, 8, 0.2)"
            stroke="#EAB308"
            strokeWidth="2"
            className="pulse-hint-ring"
          />
        )}

        {/* Arrow Body */}
        <path
          d={pathD}
          fill="none"
          stroke={isHinted ? '#EAB308' : '#000000'}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Arrow Head */}
        <polygon
          points={trianglePoints}
          fill={isHinted ? '#EAB308' : '#000000'}
        />

        {/* Transparent wider stroke for easy touch targeting on mobile devices */}
        <path
          d={pathD}
          fill="none"
          stroke="transparent"
          strokeWidth="26"
          strokeLinecap="round"
        />
      </g>
    );
  };

  return (
    <div className="screen-container game-screen">
      {/* Top Header matching Screenshot 5 */}
      <header className="game-top-bar">
        <button
          className="round-top-btn back-btn"
          onClick={() => { sound.playTap(); onBack(); }}
          aria-label="Back"
          id="game-back-btn"
        >
          <BackIcon />
        </button>

        {/* Center Pill: Level X | Name | Hearts */}
        <div className="game-status-pill">
          <div className="game-level-info">
            <span className="game-level-text">{t.level} {levelData?.id || 1}</span>
            {levelData?.name && (
              <span className="game-level-subname">
                {levelData.name.replace(/\s*\(Lv\.\d+\)/i, '')}
              </span>
            )}
          </div>
          <div className="game-hearts-container">
            {Array.from({ length: totalLives }).map((_, i) => (
              <HeartIcon key={i} filled={lives > i} />
            ))}
          </div>
        </div>

        <div className="game-top-right-group">
          {/* Gold Coin Pill with Shop trigger */}
          <button
            className="game-coin-pill-btn"
            onClick={() => { sound.playTap(); onOpenShop(); }}
            aria-label={t.shop}
            id="game-shop-coin-btn"
          >
            <CoinIcon size={18} />
            <span className="coin-count">{coins}</span>
            <span className="coin-plus-icon">+</span>
          </button>

          <button
            className="round-top-btn settings-btn"
            onClick={() => { sound.playTap(); onOpenSettings(); }}
            aria-label="Settings"
            id="game-settings-btn"
          >
            <GearIcon />
          </button>
        </div>
      </header>

      {/* Eraser mode banner notification */}
      {isEraserMode && (
        <div className="mode-banner eraser-banner">
          <span>{t.eraserModeActive}</span>
        </div>
      )}

      {/* Main Game Arena / SVG Canvas matching Screenshot 5 */}
      <main className="game-canvas-area">
        <svg
          viewBox={`0 0 ${CANVAS_SIZE} ${CANVAS_SIZE}`}
          className="puzzle-svg-board"
        >
          {/* Walls */}
          {walls.map((w, idx) => {
            if (w.isBreakable) {
              const isCracked = (w.hp || 2) === 1;
              const midX = (w.x1 + w.x2) / 2;
              const midY = (w.y1 + w.y2) / 2;
              return (
                <g key={w.id || `bgate_${idx}`} className={`breakable-gate-group ${isCracked ? 'gate-cracked' : 'gate-intact'}`}>
                  {/* Outer Warning Glow Halo */}
                  <line
                    x1={w.x1}
                    y1={w.y1}
                    x2={w.x2}
                    y2={w.y2}
                    stroke={isCracked ? '#EF4444' : '#F97316'}
                    strokeWidth="12"
                    strokeLinecap="round"
                    opacity="0.38"
                    className="gate-glow-halo"
                  />
                  {/* Main Barrier Gate Beam */}
                  <line
                    x1={w.x1}
                    y1={w.y1}
                    x2={w.x2}
                    y2={w.y2}
                    stroke={isCracked ? '#DC2626' : '#EA580C'}
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={isCracked ? '7 4' : '10 4'}
                  />
                  {/* Metal Reinforcement Inner Core */}
                  <line
                    x1={w.x1}
                    y1={w.y1}
                    x2={w.x2}
                    y2={w.y2}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeDasharray="4 6"
                    strokeLinecap="round"
                    opacity="0.9"
                  />
                  {/* Jagged fracture crack lines when cracked */}
                  {isCracked && (
                    <path
                      d={`M ${w.x1 * 0.75 + w.x2 * 0.25} ${w.y1 * 0.75 + w.y2 * 0.25} 
                          L ${midX - 3} ${midY - 4} 
                          L ${midX + 4} ${midY + 2} 
                          L ${w.x1 * 0.25 + w.x2 * 0.75} ${w.y1 * 0.25 + w.y2 * 0.75}`}
                      stroke="#FEF08A"
                      strokeWidth="2.5"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                  {/* Center HP Badge */}
                  <g transform={`translate(${midX}, ${midY})`}>
                    <circle
                      cx="0"
                      cy="0"
                      r="10.5"
                      fill={isCracked ? '#DC2626' : '#C2410C'}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x="0"
                      y="3.5"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="900"
                      fontFamily="sans-serif"
                    >
                      {w.hp || 2}
                    </text>
                  </g>
                </g>
              );
            }

            return (
              <line
                key={w.id || `wall_${idx}`}
                x1={w.x1}
                y1={w.y1}
                x2={w.x2}
                y2={w.y2}
                stroke="#000000"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            );
          })}

          {/* Rotatable Deflector Portals (Lv.75+) */}
          {rotatableGates.map((rg) => (
            <g
              key={rg.id}
              className="rotatable-gate-group"
              transform={`translate(${rg.x}, ${rg.y}) rotate(${rg.angle})`}
              onClick={(e) => {
                e.stopPropagation();
                handleRotateGate(rg.id);
              }}
              cursor="pointer"
            >
              {/* Invisible tap target expander */}
              <circle cx="0" cy="0" r="26" fill="transparent" />
              {/* Outer Pulsing Neon Tech Ring */}
              <circle
                cx="0"
                cy="0"
                r="19"
                fill="#0F172A"
                stroke="#38BDF8"
                strokeWidth="3.2"
                className="rotatable-ring-pulse"
              />
              {/* Mechanical Guide Notches */}
              <line x1="-17" y1="0" x2="-13" y2="0" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="13" y1="0" x2="17" y2="0" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="0" y1="-17" x2="0" y2="-13" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="0" y1="13" x2="0" y2="17" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
              
              {/* Deflector Arrow Pointer (Points UP at angle 0) */}
              <path
                d="M 0 -12 L 7 3 L 2.5 3 L 2.5 10 L -2.5 10 L -2.5 3 L -7 3 Z"
                fill="#38BDF8"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              {/* Center Pivot Gem */}
              <circle cx="0" cy="0" r="3.2" fill="#FFFFFF" />
              
              {/* Rotation tap hint badge */}
              <g transform="translate(13, -13)">
                <circle cx="0" cy="0" r="6" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1" />
                <text x="0" y="2.2" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="bold">↻</text>
              </g>
            </g>
          ))}

          {/* Arrows */}
          {arrows.map(renderArrow)}
        </svg>
      </main>

      {/* 4 Bottom Power-up Booster Buttons */}
      <footer className="game-boosters-bar">
        {/* 1. Lightbulb (Hint) */}
        <button
          className="booster-round-btn"
          onClick={handleUseHint}
          aria-label={t.hint}
          title={hintsLeft > 0 ? `${t.hint} (${hintsLeft})` : `${t.hint} - ${t.buy} (${t.shop})`}
          id="booster-hint-btn"
        >
          <div className="booster-icon-wrap">
            <LightbulbIcon />
          </div>
          <span className={`booster-count-badge ${hintsLeft === 0 ? 'badge-shop-add' : ''}`}>
            {hintsLeft > 0 ? hintsLeft : '+'}
          </span>
        </button>

        {/* 2. Eraser */}
        <button
          className={`booster-round-btn ${isEraserMode ? 'active-booster' : ''}`}
          onClick={handleUseEraser}
          aria-label={t.eraser}
          title={erasersLeft > 0 ? `${t.eraser} (${erasersLeft})` : `${t.eraser} - ${t.buy} (${t.shop})`}
          id="booster-eraser-btn"
        >
          <div className="booster-icon-wrap">
            <EraserIcon />
          </div>
          <span className={`booster-count-badge ${erasersLeft === 0 ? 'badge-shop-add' : ''}`}>
            {erasersLeft > 0 ? erasersLeft : '+'}
          </span>
        </button>

        {/* 3. Magic Wand */}
        <button
          className="booster-round-btn"
          onClick={handleUseWand}
          aria-label={t.wand}
          title={wandsLeft > 0 ? `${t.wand} (${wandsLeft})` : `${t.wand} - ${t.buy} (${t.shop})`}
          id="booster-wand-btn"
        >
          <div className="booster-icon-wrap">
            <MagicWandIcon />
          </div>
          <span className={`booster-count-badge ${wandsLeft === 0 ? 'badge-shop-add' : ''}`}>
            {wandsLeft > 0 ? wandsLeft : '+'}
          </span>
        </button>

        {/* 4. Laser Ruler */}
        <button
          className={`booster-round-btn ${showLaserGuides ? 'active-booster' : ''}`}
          onClick={handleUseRuler}
          aria-label={t.ruler}
          title={rulersLeft > 0 ? `${t.ruler} (${rulersLeft})` : `${t.ruler} - ${t.buy} (${t.shop})`}
          id="booster-ruler-btn"
        >
          <div className="booster-icon-wrap">
            <RulerIcon />
          </div>
          <span className={`booster-count-badge ${rulersLeft === 0 ? 'badge-shop-add' : ''}`}>
            {rulersLeft > 0 ? rulersLeft : '+'}
          </span>
        </button>
      </footer>

      {/* Game Over Modal */}
      {isGameOver && (
        <div className="game-modal-overlay">
          <div className="game-modal-card gameover-card">
            <h2 className="modal-title text-danger">{t.outOfLives}</h2>
            <p className="modal-desc">{t.outOfLivesDesc}</p>
            <div className="modal-actions-col">
              <button
                className="modal-cta-btn btn-revive"
                onClick={() => {
                  sound.playPowerUp();
                  setLives(3);
                  setIsGameOver(false);
                }}
                id="btn-revive-game"
              >
                {t.revive}
              </button>
              <button
                className="modal-cta-btn btn-retry"
                onClick={() => {
                  sound.playTap();
                  setArrows(JSON.parse(JSON.stringify(levelData.arrows || [])));
                  setLives(3);
                  setIsGameOver(false);
                }}
                id="btn-retry-game"
              >
                {t.retry}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
