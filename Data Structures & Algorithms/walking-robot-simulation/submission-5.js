class Solution {
    robotSim(commands, obstacles) {
        let max = 0
        let position = {x: 0, y: 0}
        let dir = 0
        let directions = [[0, 1], [1, 0], [0, -1], [-1, 0]]
        let block = new Set(obstacles.map((i) => `${i[0]},${i[1]}`))

        for(const cmd of commands){
            if(cmd === -1){
                dir++
                if(dir > 3) dir = 0
            } else if (cmd === -2){
                dir--
                if(dir < 0) dir = 3
            }

            let nextX = position.x
            let nextY = position.y

            for(let i = 0; i < cmd; i++){
                nextX += directions[dir][0]
                nextY += directions[dir][1]

                if(block.has(`${nextX},${nextY}`)) break

                position.x = nextX
                position.y = nextY
            }

            max = Math.max(max, position.x * position.x + position.y * position.y)
        }

        return max
    }
}
