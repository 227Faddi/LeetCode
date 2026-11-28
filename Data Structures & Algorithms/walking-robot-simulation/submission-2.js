class Solution {
  robotSim(commands, obstacles) {
    const blocked = new Set(obstacles.map(([x, y]) => `${x},${y}`));
    // Clockwise order: North (0), East (1), South (2), West (3)
    const dirs = [
      [0, 1],
      [1, 0],
      [0, -1],
      [-1, 0],
    ];

    let x = 0;
    let y = 0;
    let dirIdx = 0;
    let maxDistSq = 0;

    for (const cmd of commands) {
      if (cmd === -2) {
        dirIdx -= 1;
        if (dirIdx < 0) dirIdx = 3;
        continue;
      }

      if (cmd === -1) {
        dirIdx += 1;
        if (dirIdx > 3) dirIdx = 0;
        continue;
      }

      const [dx, dy] = dirs[dirIdx];

      for (let step = 0; step < cmd; step++) {
        const nextX = x + dx;
        const nextY = y + dy;

        if (blocked.has(`${nextX},${nextY}`)) {
          break;
        }

        x = nextX;
        y = nextY;
        maxDistSq = Math.max(maxDistSq, x * x + y * y);
      }
    }

    return maxDistSq;
  }
}