class Solution {
    robotSim(commands, obstacles) {
        let max = 0
        let position = { x: 0, y: 0}
        let direction = 0
        let directions = [[0, 1], [1, 0], [0, -1], [-1, 0]]
        let block = new Set(obstacles.map((i) => `${i[0]},${i[1]}`))

        for(const cmd of commands){
            if(cmd === -1){
                direction++
                if(direction > 3) direction = 0
            } else if(cmd === -2){
                direction--
                if(direction < 0) direction = 3
            }

            let x = position.x
            let y = position.y

            for(let i = 0; i < cmd; i++){
                x += directions[direction][0]
                y += directions[direction][1]

                if(block.has(`${x},${y}`)) break;

                position.x = x
                position.y = y
            }
            console.log(position)
            max = Math.max(max, position.x * position.x + position.y * position.y)
        }
        
        return max
    }
}
