import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { checkArrowEscape, linesIntersect, getArrowSegments, ROTATION_DIRS, CANVAS_SIZE } from './src/utils/puzzleEngine.js';
import { solveWithBreakables } from './src/utils/solver.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Handcrafted introductory levels 1 to 5
const HANDCRAFTED_LEVELS = [
  // Level 1: Gentle introduction
  {
    id: 1,
    name: 'First Escape',
    walls: [
      { id: 'w1', x1: 140, y1: 150, x2: 240, y2: 150 },
      { id: 'w2', x1: 140, y1: 150, x2: 140, y2: 250 },
      { id: 'w3', x1: 140, y1: 250, x2: 240, y2: 250 }
    ],
    arrows: [
      { id: 'a1', type: 'straight', startX: 180, startY: 185, endX: 235, endY: 185, dir: 'right' },
      { id: 'a2', type: 'straight', startX: 180, startY: 220, endX: 235, endY: 220, dir: 'right' }
    ],
    rotatableGates: [],
    lives: 3
  },
  // Level 2: Interlocking sequence
  {
    id: 2,
    name: 'Clear the Road',
    walls: [
      { id: 'w1', x1: 140, y1: 140, x2: 260, y2: 140 },
      { id: 'w2', x1: 140, y1: 140, x2: 140, y2: 260 },
      { id: 'w3', x1: 140, y1: 260, x2: 260, y2: 260 }
    ],
    arrows: [
      { id: 'a1', type: 'straight', startX: 215, startY: 185, endX: 255, endY: 185, dir: 'right' },
      { id: 'a2', type: 'straight', startX: 160, startY: 185, endX: 200, endY: 185, dir: 'right' },
      { id: 'a3', type: 'straight', startX: 180, startY: 225, endX: 245, endY: 225, dir: 'right' }
    ],
    rotatableGates: [],
    lives: 3
  },
  // Level 3: Box Escape with Bent Arrow
  {
    id: 3,
    name: 'The Box Escape',
    walls: [
      { id: 'w1', x1: 160, y1: 150, x2: 250, y2: 150 },
      { id: 'w2', x1: 250, y1: 150, x2: 250, y2: 225 },
      { id: 'w3', x1: 250, y1: 255, x2: 250, y2: 270 },
      { id: 'w4', x1: 160, y1: 270, x2: 190, y2: 270 },
      { id: 'w5', x1: 220, y1: 270, x2: 250, y2: 270 },
      { id: 'w6', x1: 160, y1: 150, x2: 160, y2: 195 },
      { id: 'w7', x1: 160, y1: 235, x2: 160, y2: 270 }
    ],
    arrows: [
      {
        id: 'a1',
        type: 'bent',
        points: [
          { x: 150, y: 215 },
          { x: 130, y: 215 },
          { x: 130, y: 160 }
        ],
        dir: 'up'
      },
      { id: 'a2', type: 'straight', startX: 135, startY: 235, endX: 135, endY: 265, dir: 'down' },
      { id: 'a3', type: 'straight', startX: 275, startY: 265, endX: 275, endY: 160, dir: 'up' },
      { id: 'a4', type: 'straight', startX: 205, startY: 170, endX: 205, endY: 215, dir: 'down' },
      { id: 'a5', type: 'straight', startX: 180, startY: 240, endX: 235, endY: 240, dir: 'right' }
    ],
    rotatableGates: [],
    lives: 3
  },
  // Level 4: Dual Exit Corridor
  {
    id: 4,
    name: 'Dual Exit',
    walls: [
      { id: 'w1', x1: 130, y1: 140, x2: 270, y2: 140 },
      { id: 'w2', x1: 130, y1: 260, x2: 270, y2: 260 },
      { id: 'w3', x1: 130, y1: 140, x2: 130, y2: 190 },
      { id: 'w4', x1: 130, y1: 220, x2: 130, y2: 260 }
    ],
    arrows: [
      { id: 'a1', type: 'straight', startX: 200, startY: 205, endX: 140, endY: 205, dir: 'left' },
      { id: 'a2', type: 'straight', startX: 180, startY: 170, endX: 245, endY: 170, dir: 'right' },
      { id: 'a3', type: 'straight', startX: 180, startY: 235, endX: 245, endY: 235, dir: 'right' }
    ],
    rotatableGates: [],
    lives: 3
  },
  // Level 5: Corner Trap
  {
    id: 5,
    name: 'Corner Trap',
    walls: [
      { id: 'w1', x1: 140, y1: 140, x2: 260, y2: 140 },
      { id: 'w2', x1: 260, y1: 140, x2: 260, y2: 260 },
      { id: 'w3', x1: 140, y1: 260, x2: 260, y2: 260 }
    ],
    arrows: [
      { id: 'a1', type: 'straight', startX: 210, startY: 175, endX: 155, endY: 175, dir: 'left' },
      { id: 'a2', type: 'straight', startX: 210, startY: 225, endX: 155, endY: 225, dir: 'left' },
      {
        id: 'a3',
        type: 'bent',
        points: [{ x: 235, y: 245 }, { x: 235, y: 155 }, { x: 155, y: 155 }],
        dir: 'left'
      }
    ],
    rotatableGates: [],
    lives: 3
  }
];

function checkRestCollisionWithWall(arrow, walls) {
  const segs = getArrowSegments(arrow, true);
  for (const s of segs) {
    for (const w of walls) {
      if (linesIntersect(s.x1, s.y1, s.x2, s.y2, w.x1, w.y1, w.x2, w.y2)) {
        return true;
      }
    }
  }
  return false;
}

function checkOverlapAtRest(arrow, placed) {
  const segs1 = getArrowSegments(arrow, true);
  for (const p of placed) {
    const segs2 = getArrowSegments(p, true);
    for (const s1 of segs1) {
      for (const s2 of segs2) {
        if (linesIntersect(s1.x1, s1.y1, s1.x2, s1.y2, s2.x1, s2.y1, s2.x2, s2.y2)) {
          return true;
        }
      }
    }
    const mid1 = { x: (arrow.startX + arrow.endX) / 2, y: (arrow.startY + arrow.endY) / 2 };
    const mid2 = { x: (p.startX + p.endX) / 2, y: (p.startY + p.endY) / 2 };
    if (Math.hypot(mid1.x - mid2.x, mid1.y - mid2.y) < 14) {
      return true;
    }
  }
  return false;
}

// Build a UNIQUE, highly varied labyrinth geometry for every single level
export function buildHardLevel(levelNum, isChallenge = false, tier = 'easy') {
  if (!isChallenge && levelNum <= HANDCRAFTED_LEVELS.length) {
    return HANDCRAFTED_LEVELS[levelNum - 1];
  }

  let seed = levelNum * 13579 + (isChallenge ? (tier === 'hard' ? 888888 : tier === 'medium' ? 444444 : 222222) : 98765);
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const hasBreakable = (levelNum >= 50 && !isChallenge) || (isChallenge && tier !== 'easy');
  const hasRotatable = (levelNum >= 75 && !isChallenge) || (isChallenge && tier === 'hard');

  const walls = [];
  const rotatableGates = [];

  // Unique perimeter with randomized aperture slots
  const minX = 65 + Math.floor(rand() * 20);
  const maxX = 335 - Math.floor(rand() * 20);
  const minY = 65 + Math.floor(rand() * 20);
  const maxY = 335 - Math.floor(rand() * 20);

  // Apertures (exits)
  const topMid = Math.floor((minX + maxX) / 2) + Math.floor(rand() * 26) - 13;
  const botMid = Math.floor((minX + maxX) / 2) + Math.floor(rand() * 26) - 13;
  const leftMid = Math.floor((minY + maxY) / 2) + Math.floor(rand() * 26) - 13;
  const rightMid = Math.floor((minY + maxY) / 2) + Math.floor(rand() * 26) - 13;
  const gap = 18;

  // Top perimeter
  walls.push({ id: `w_t1_${levelNum}`, x1: minX, y1: minY, x2: topMid - gap, y2: minY });
  if (hasBreakable && rand() > 0.5) {
    walls.push({ id: `bg_t_${levelNum}`, x1: topMid - gap, y1: minY, x2: topMid + gap, y2: minY, isBreakable: true, maxHp: 2, hp: 2 });
  }
  walls.push({ id: `w_t2_${levelNum}`, x1: topMid + gap, y1: minY, x2: maxX, y2: minY });

  // Bottom perimeter
  walls.push({ id: `w_b1_${levelNum}`, x1: minX, y1: maxY, x2: botMid - gap, y2: maxY });
  walls.push({ id: `w_b2_${levelNum}`, x1: botMid + gap, y1: maxY, x2: maxX, y2: maxY });

  // Left perimeter
  walls.push({ id: `w_l1_${levelNum}`, x1: minX, y1: minY, x2: minX, y2: leftMid - gap });
  walls.push({ id: `w_l2_${levelNum}`, x1: minX, y1: leftMid + gap, x2: minX, y2: maxY });

  // Right perimeter
  walls.push({ id: `w_r1_${levelNum}`, x1: maxX, y1: minY, x2: maxX, y2: rightMid - gap });
  if (hasBreakable && !walls.some(w => w.isBreakable)) {
    walls.push({ id: `bg_r_${levelNum}`, x1: maxX, y1: rightMid - gap, x2: maxX, y2: rightMid + gap, isBreakable: true, maxHp: 2, hp: 2 });
  }
  walls.push({ id: `w_r2_${levelNum}`, x1: maxX, y1: rightMid + gap, x2: maxX, y2: maxY });

  // Procedural Interior Dividers
  const midX = Math.floor((minX + maxX) / 2);
  const midY = Math.floor((minY + maxY) / 2);
  const variant = (levelNum + Math.floor(rand() * 8)) % 8;

  if (variant === 0) {
    walls.push({ id: `iw1_${levelNum}`, x1: minX + 45, y1: midY, x2: midX - 25, y2: midY });
    walls.push({ id: `iw2_${levelNum}`, x1: midX + 25, y1: midY, x2: maxX - 45, y2: midY });
    walls.push({ id: `iw3_${levelNum}`, x1: midX, y1: minY + 45, x2: midX, y2: midY - 25 });
    walls.push({ id: `iw4_${levelNum}`, x1: midX, y1: midY + 25, x2: midX, y2: maxY - 45 });
  } else if (variant === 1) {
    walls.push({ id: `iw1_${levelNum}`, x1: midX - 45, y1: minY + 35, x2: midX - 45, y2: maxY - 35 });
    walls.push({ id: `iw2_${levelNum}`, x1: midX + 45, y1: minY + 35, x2: midX + 45, y2: maxY - 35 });
  } else if (variant === 2) {
    walls.push({ id: `iw1_${levelNum}`, x1: minX + 30, y1: minY + 55, x2: maxX - 65, y2: minY + 55 });
    walls.push({ id: `iw2_${levelNum}`, x1: minX + 65, y1: maxY - 55, x2: maxX - 30, y2: maxY - 55 });
  } else if (variant === 3) {
    walls.push({ id: `iw1_${levelNum}`, x1: midX - 45, y1: midY - 45, x2: midX + 45, y2: midY - 45 });
    walls.push({ id: `iw2_${levelNum}`, x1: midX + 45, y1: midY - 45, x2: midX + 45, y2: midY + 45 });
    walls.push({ id: `iw3_${levelNum}`, x1: midX - 45, y1: midY + 45, x2: midX + 45, y2: midY + 45 });
  } else if (variant === 4) {
    walls.push({ id: `iw1_${levelNum}`, x1: minX + 40, y1: minY + 50, x2: minX + 90, y2: minY + 50 });
    walls.push({ id: `iw2_${levelNum}`, x1: maxX - 90, y1: maxY - 50, x2: maxX - 40, y2: maxY - 50 });
  } else if (variant === 5) {
    walls.push({ id: `iw1_${levelNum}`, x1: minX + 40, y1: midY - 30, x2: maxX - 40, y2: midY - 30 });
    walls.push({ id: `iw2_${levelNum}`, x1: midX, y1: midY - 30, x2: midX, y2: maxY - 40 });
  } else if (variant === 6) {
    walls.push({ id: `iw1_${levelNum}`, x1: minX + 35, y1: midY - 45, x2: maxX - 35, y2: midY - 45 });
    walls.push({ id: `iw2_${levelNum}`, x1: minX + 35, y1: midY + 45, x2: maxX - 35, y2: midY + 45 });
  } else {
    walls.push({ id: `iw1_${levelNum}`, x1: midX - 35, y1: midY - 35, x2: midX + 35, y2: midY - 35 });
    walls.push({ id: `iw2_${levelNum}`, x1: midX + 35, y1: midY - 35, x2: midX + 35, y2: midY + 35 });
    walls.push({ id: `iw3_${levelNum}`, x1: midX - 35, y1: midY + 35, x2: midX + 35, y2: midY + 35 });
  }

  // Rotatable Deflector Portals (Lv.75+ and Challenge Hard)
  if (hasRotatable) {
    const rx = midX + 28;
    const ry = rightMid; // perfectly aligned with open right aperture!
    rotatableGates.push({
      id: `rot_${levelNum}`,
      x: rx,
      y: ry,
      angle: 0,
      deflectDir: 'up',
      isRotatable: true
    });

    // Add wall directly above the gate blocking direct upward escape
    walls.push({
      id: `rot_block_${levelNum}`,
      x1: rx - 20,
      y1: ry - 28,
      x2: rx + 20,
      y2: ry - 28
    });
  }

  const numBreakables = walls.filter(w => w.isBreakable).length;
  const lives = numBreakables > 0 ? numBreakables + 1 : 3;

  // 10x Difficulty Ramp Arrow Counts
  let targetCount;
  if (!isChallenge) {
    if (levelNum <= 15) {
      targetCount = 8 + Math.floor((levelNum - 6) * (3 / 9)); // 8 to 11
    } else if (levelNum <= 30) {
      targetCount = 12 + Math.floor((levelNum - 16) * (4 / 14)); // 12 to 16
    } else if (levelNum <= 49) {
      targetCount = 16 + Math.floor((levelNum - 31) * (4 / 18)); // 16 to 20
    } else if (levelNum <= 74) {
      targetCount = 19 + Math.floor((levelNum - 50) * (4 / 24)); // 19 to 23
    } else {
      targetCount = 20 + Math.floor((levelNum - 75) * (4 / 25)); // 20 to 24
    }
  } else {
    if (tier === 'easy') targetCount = 14 + (levelNum % 4);
    else if (tier === 'medium') targetCount = 18 + (levelNum % 5);
    else targetCount = 21 + (levelNum % 4);
  }

  // Dense 15x15 grid
  const xs = [72, 90, 108, 126, 144, 162, 180, 200, 220, 238, 256, 274, 292, 310, 328];
  const ys = [72, 90, 108, 126, 144, 162, 180, 200, 220, 238, 256, 274, 292, 310, 328];
  const dirs = ['up', 'down', 'left', 'right'];
  const len = 24;

  const validCandidates = [];
  const priorityCandidates = [];

  // Craft deflector arrow for rotatable gate
  if (rotatableGates.length > 0) {
    const rg = rotatableGates[0];
    const defCand = {
      id: `def_arr_${levelNum}`,
      type: 'straight',
      startX: rg.x,
      startY: rg.y + 45,
      endX: rg.x,
      endY: rg.y + 18,
      dir: 'up'
    };
    if (!checkRestCollisionWithWall(defCand, walls)) {
      priorityCandidates.push(defCand);
    }
  }

  // Craft rammer arrow for breakable gate
  const breakableWall = walls.find(w => w.isBreakable);
  if (breakableWall) {
    const bgX = (breakableWall.x1 + breakableWall.x2) / 2;
    const bgY = (breakableWall.y1 + breakableWall.y2) / 2;
    if (Math.abs(breakableWall.y1 - minY) < 5) {
      // Top gate -> rammer moves UP
      const ramCand = {
        id: `ram_arr_${levelNum}`,
        type: 'straight',
        startX: bgX,
        startY: bgY + 45,
        endX: bgX,
        endY: bgY + 18,
        dir: 'up'
      };
      if (!checkRestCollisionWithWall(ramCand, walls)) priorityCandidates.push(ramCand);
    } else {
      // Right gate -> rammer moves RIGHT
      const ramCand = {
        id: `ram_arr_${levelNum}`,
        type: 'straight',
        startX: bgX - 45,
        startY: bgY,
        endX: bgX - 18,
        endY: bgY,
        dir: 'right'
      };
      if (!checkRestCollisionWithWall(ramCand, walls)) priorityCandidates.push(ramCand);
    }
  }

  for (const x of xs) {
    for (const y of ys) {
      for (const dir of dirs) {
        let startX = x, startY = y, endX = x, endY = y;
        if (dir === 'up') { startY = y + len / 2; endY = y - len / 2; }
        else if (dir === 'down') { startY = y - len / 2; endY = y + len / 2; }
        else if (dir === 'left') { startX = x + len / 2; endX = x - len / 2; }
        else if (dir === 'right') { startX = x - len / 2; endX = x + len / 2; }

        const cand = { id: `c_${validCandidates.length}`, type: 'straight', startX, startY, endX, endY, dir };
        if (!checkRestCollisionWithWall(cand, walls)) {
          let canEscapeEmpty = checkArrowEscape(cand, [], walls, rotatableGates).canEscape;
          if (!canEscapeEmpty && rotatableGates.length > 0) {
            const orig = rotatableGates[0].angle;
            for (const a of [90, 180, 270]) {
              rotatableGates[0].angle = a;
              rotatableGates[0].deflectDir = ROTATION_DIRS[a];
              if (checkArrowEscape(cand, [], walls, rotatableGates).canEscape) {
                canEscapeEmpty = true;
                break;
              }
            }
            rotatableGates[0].angle = orig;
            rotatableGates[0].deflectDir = ROTATION_DIRS[orig];
          }
          if (canEscapeEmpty) {
            validCandidates.push(cand);
          }
        }

        if ((levelNum > 15 || isChallenge) && (dir === 'up' || dir === 'down')) {
          const bend = {
            id: `cb_${validCandidates.length}`,
            type: 'bent',
            points: [
              { x: startX - 16, y: startY },
              { x: startX, y: startY },
              { x: endX, y: endY }
            ],
            dir
          };
          if (!checkRestCollisionWithWall(bend, walls)) {
            if (checkArrowEscape(bend, [], walls, rotatableGates).canEscape) {
              validCandidates.push(bend);
            }
          }
        }
      }
    }
  }

  // Shuffle standard candidate pool
  for (let i = validCandidates.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [validCandidates[i], validCandidates[j]] = [validCandidates[j], validCandidates[i]];
  }

  // Combine: priority candidates first
  const allCandidates = [...priorityCandidates, ...validCandidates];

  // Place arrows incrementally checking solvability
  const placed = [];
  for (const cand of allCandidates) {
    if (placed.length >= targetCount) break;
    if (checkOverlapAtRest(cand, placed)) continue;

    const testItem = { ...cand, id: `arr_${levelNum}_${placed.length + 1}` };

    // Fast-path: if testItem can escape directly, placed + testItem is 100% solvable!
    const quick = checkArrowEscape(testItem, placed, walls, rotatableGates);
    if (quick.canEscape) {
      placed.push(testItem);
      continue;
    }

    const res = solveWithBreakables({ walls, arrows: [...placed, testItem], rotatableGates, lives });
    if (res.isSolvable) {
      placed.push(testItem);
    }
  }

  const finalCheck = solveWithBreakables({ walls, arrows: placed, rotatableGates, lives });
  if (!finalCheck.isSolvable || placed.length === 0) {
    throw new Error(`Level ${levelNum} generation failed solvability!`);
  }

  return {
    id: levelNum,
    name: isChallenge ? `Challenge ${tier.toUpperCase()} ${levelNum}` : `Labyrinth ${levelNum}`,
    walls,
    arrows: placed,
    rotatableGates,
    lives
  };
}

console.log('Generating 100 Main Levels (Lv.1 to Lv.100)...');
const all100 = [];
for (let i = 1; i <= 100; i++) {
  const lvl = buildHardLevel(i, false);
  const sol = solveWithBreakables(lvl);
  if (!sol.isSolvable || sol.remainingCount > 0) {
    throw new Error(`Main Level ${i} failed solvability test!`);
  }
  all100.push(lvl);
  if (i % 20 === 0) {
    console.log(`Verified Lv.${i}: arrows=${lvl.arrows.length}, lives=${lvl.lives}, brokenGates=${sol.brokenGatesCount}, deflections=${sol.deflectionsCount}, solvable=${sol.isSolvable}`);
  }
}
console.log('All 100 Main Levels generated & 100% mathematically verified!');

console.log('Generating 30 Challenge Levels (Easy, Medium, Hard)...');
const challengeEasy = [];
for (let i = 1; i <= 10; i++) {
  const lvl = buildHardLevel(i, true, 'easy');
  const sol = solveWithBreakables(lvl);
  if (!sol.isSolvable || sol.remainingCount > 0) throw new Error(`Challenge Easy ${i} unsolvable!`);
  challengeEasy.push(lvl);
}

const challengeMedium = [];
for (let i = 1; i <= 10; i++) {
  const lvl = buildHardLevel(i, true, 'medium');
  const sol = solveWithBreakables(lvl);
  if (!sol.isSolvable || sol.remainingCount > 0) throw new Error(`Challenge Medium ${i} unsolvable!`);
  challengeMedium.push(lvl);
}

const challengeHard = [];
for (let i = 1; i <= 10; i++) {
  const lvl = buildHardLevel(i, true, 'hard');
  const sol = solveWithBreakables(lvl);
  if (!sol.isSolvable || sol.remainingCount > 0) throw new Error(`Challenge Hard ${i} unsolvable!`);
  challengeHard.push(lvl);
}
console.log('All 30 Challenge Levels generated & 100% mathematically verified!');

// Write out src/data/levels.js
const fileContent = `import { checkArrowEscape, linesIntersect, getArrowSegments } from '../utils/puzzleEngine.js';
import { solve, solveWithBreakables } from '../utils/solver.js';

// Pre-generated, mathematically verified 100% solvable Main Levels (1 to 100)
// 10x Difficulty Ramp up to 24 arrows, with Breakable Barrier Gates on Lv.50+ and 360-deg Rotatable Deflectors on Lv.75+
export const ALL_100_LEVELS = ${JSON.stringify(all100, null, 2)};

export const HANDCRAFTED_LEVELS = ALL_100_LEVELS.slice(0, 5);

// 30 Verified Challenge Levels with extreme difficulty (Hard has up to 24 arrows + Rotatable Deflector Gates)
export const CHALLENGE_LEVELS = {
  easy: ${JSON.stringify(challengeEasy, null, 2)},
  medium: ${JSON.stringify(challengeMedium, null, 2)},
  hard: ${JSON.stringify(challengeHard, null, 2)}
};

// Daily Puzzle Generator
export function getDailyLevel() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  const pool = [...CHALLENGE_LEVELS.medium, ...CHALLENGE_LEVELS.hard, ...ALL_100_LEVELS.slice(50, 99)];
  const picked = JSON.parse(JSON.stringify(pool[dayOfYear % pool.length]));
  picked.id = 'daily';
  picked.name = \`Daily \${today.getDate()}/\${today.getMonth() + 1}\`;
  return picked;
}

// Procedural Level Accessor
export function generateProceduralLevel(levelNum, isChallenge = false, tier = 'easy') {
  if (!isChallenge && levelNum <= ALL_100_LEVELS.length) {
    return JSON.parse(JSON.stringify(ALL_100_LEVELS[levelNum - 1]));
  }
  if (isChallenge) {
    const list = CHALLENGE_LEVELS[tier] || CHALLENGE_LEVELS.easy;
    const idx = (levelNum - 1) % list.length;
    return JSON.parse(JSON.stringify(list[idx]));
  }
  const idx = (levelNum - 1) % ALL_100_LEVELS.length;
  return JSON.parse(JSON.stringify(ALL_100_LEVELS[idx]));
}
`;

const outputPath = path.resolve(__dirname, 'src/data/levels.js');
fs.writeFileSync(outputPath, fileContent, 'utf-8');
console.log(`Successfully generated and wrote ${outputPath}!`);
