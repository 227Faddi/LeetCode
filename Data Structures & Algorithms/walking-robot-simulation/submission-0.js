class Solution {
  robotSim(commands, obstacles) {
    const coor = { x: 0, y: 0, dir: "n" };
    const obst = new Set();

    for (const [x, y] of obstacles) {
      obst.add(`${x},${y}`);
    }

    let max = 0;

    for (let i = 0; i < commands.length; i++) {
      if (commands[i] === -1) {
        this.rotate(coor, "r");
      } else if (commands[i] === -2) {
        this.rotate(coor, "l");
      } else {
        this.move(coor, commands[i], obst);
        max = Math.max(max, coor.x * coor.x + coor.y * coor.y);
      }
    }

    return max;
  }

  move(coor, steps, obst) {
    const delta = {
      n: [0, 1],
      s: [0, -1],
      e: [1, 0],
      w: [-1, 0],
    };
    const [dx, dy] = delta[coor.dir];

    for (let j = 0; j < steps; j++) {
      const nextX = coor.x + dx;
      const nextY = coor.y + dy;
      if (obst.has(`${nextX},${nextY}`)) {
        break;
      }
      coor.x = nextX;
      coor.y = nextY;
    }
  }

  rotate(coor, turn) {
    const dirs = ["n", "e", "s", "w"];
    let n = dirs.indexOf(coor.dir);

    if (turn === "l") {
      n -= 1;
    } else if (turn === "r") {
      n += 1;
    }

    if (n === 4) {
      n = 0;
    } else if (n === -1) {
      n = 3;
    }

    coor.dir = dirs[n];
  }
}