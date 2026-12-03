// Solver utility to verify level solvability and calculate difficulty metrics
import { checkArrowEscape, ROTATION_DIRS } from './puzzleEngine.js';

/**
 * Solves an Arrow Escape level with support for:
 * 1. Standard interlocking arrows
 * 2. Breakable Barrier Gates (HP=2 -> HP=1 -> Shatter)
 * 3. Rotatable Deflector Gates (rotatable 360-deg in 90-deg increments)
 */
export function solveWithBreakables(level) {
  if (!level || !level.arrows || level.arrows.length === 0) {
    return {
      isSolvable: true,
      solutionOrder: [],
      dependencyDepth: 0,
      initialFreeCount: 0,
      isTrivial: true,
      remainingCount: 0,
      livesLeft: level?.lives || 3,
      brokenGatesCount: 0,
      deflectionsCount: 0
    };
  }

  let remaining = [...level.arrows];
  let walls = JSON.parse(JSON.stringify(level.walls || []));
  let rotatableGates = JSON.parse(JSON.stringify(level.rotatableGates || []));
  let lives = level.lives || 3;
  let brokenGatesCount = 0;
  let deflectionsCount = 0;
  let rounds = 0;
  const maxRounds = 400;
  const solutionOrder = [];
  let dependencyDepth = 0;

  // Measure initial free arrows
  let initialFreeCount = 0;
  for (const arrow of remaining) {
    if (checkArrowEscape(arrow, remaining, walls, rotatableGates).canEscape) {
      initialFreeCount++;
    }
  }

  while (remaining.length > 0 && rounds < maxRounds) {
    rounds++;

    // 1. Try finding all arrows that can escape right now with current gate angles
    let escapedIdx = -1;
    for (let i = 0; i < remaining.length; i++) {
      const res = checkArrowEscape(remaining[i], remaining, walls, rotatableGates);
      if (res.canEscape) {
        escapedIdx = i;
        if (res.isDeflected) deflectionsCount++;
        break;
      }
    }

    if (escapedIdx !== -1) {
      dependencyDepth++;
      solutionOrder.push(remaining[escapedIdx].id);
      remaining.splice(escapedIdx, 1);
      continue;
    }

    // 2. Check if rotating any rotatable deflector gate allows an arrow to escape!
    let foundRotation = false;
    if (rotatableGates.length > 0) {
      for (const gate of rotatableGates) {
        for (const angle of [0, 90, 180, 270]) {
          gate.angle = angle;
          gate.deflectDir = ROTATION_DIRS[angle];
          for (let i = 0; i < remaining.length; i++) {
            const res = checkArrowEscape(remaining[i], remaining, walls, rotatableGates);
            if (res.canEscape) {
              escapedIdx = i;
              foundRotation = true;
              if (res.isDeflected) deflectionsCount++;
              break;
            }
          }
          if (foundRotation) break;
        }
        if (foundRotation) break;
      }
    }

    if (foundRotation && escapedIdx !== -1) {
      dependencyDepth++;
      solutionOrder.push(remaining[escapedIdx].id);
      remaining.splice(escapedIdx, 1);
      continue;
    }

    // 3. If no arrow can escape, try hitting a breakable gate
    let hitGate = null;
    let ramArrowIdx = -1;
    for (let i = 0; i < remaining.length; i++) {
      const res = checkArrowEscape(remaining[i], remaining, walls, rotatableGates);
      if (!res.canEscape && res.blocker === 'wall' && res.blockerObj?.isBreakable && (res.blockerObj.hp || 0) > 0) {
        hitGate = res.blockerObj;
        ramArrowIdx = i;
        break;
      }
    }

    if (hitGate && ramArrowIdx !== -1) {
      dependencyDepth++;
      const wallInArr = walls.find(w => w.id === hitGate.id);
      const currentHp = wallInArr ? wallInArr.hp : hitGate.hp;

      if (currentHp === 2) {
        lives -= 1;
        walls = walls.map(w => w.id === hitGate.id ? { ...w, hp: 1 } : w);
        if (lives <= 0) {
          return {
            isSolvable: false,
            remainingCount: remaining.length,
            livesLeft: lives,
            brokenGatesCount,
            deflectionsCount,
            reason: 'out_of_lives',
            solutionOrder,
            dependencyDepth,
            initialFreeCount
          };
        }
      } else if (currentHp === 1) {
        walls = walls.filter(w => w.id !== hitGate.id);
        brokenGatesCount++;
        // Ram arrow can escape if unblocked
        const recheck = checkArrowEscape(remaining[ramArrowIdx], remaining, walls, rotatableGates);
        if (recheck.canEscape) {
          solutionOrder.push(remaining[ramArrowIdx].id);
          remaining.splice(ramArrowIdx, 1);
        }
      }
      continue;
    }

    // No free arrows and no breakable gates reachable -> stuck
    break;
  }

  const isSolvable = remaining.length === 0;
  const isTrivial = initialFreeCount === level.arrows.length && level.arrows.length > 1;

  return {
    isSolvable,
    solutionOrder,
    dependencyDepth,
    initialFreeCount,
    isTrivial,
    remainingCount: remaining.length,
    livesLeft: lives,
    brokenGatesCount,
    deflectionsCount,
    stuckArrows: remaining.map(a => a.id)
  };
}

/**
 * Main solver entry point.
 */
export function solve(level) {
  return solveWithBreakables(level);
}
