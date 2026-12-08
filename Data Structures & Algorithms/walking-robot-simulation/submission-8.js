class Solution {
    robotSim(commands, obstacles) {
        // p 
        // r
        // e
        // p

        // create different directions and possible moves
        // put all the obstacles in a set
        // loop into all commands
        // if -2 turn left
        // if -1 turn right
        // if a valid move num
        // do one step at the time until we do all of them
        // but if there's an obstacle, skip and go to the next command
        // check the max of x * x + y * y
        // at the of all commands return max res

        let max = 0
        let direction = 0
        let position = { x: 0, y: 0 }
        let directions = [[0, 1], [1, 0], [0, -1], [-1, 0]]
        let block = new Set(obstacles.map((i) => `${i[0]},${i[1]}`))

        for(const cmd of commands){
            if(cmd === -2){
                direction--
                if(direction < 0) direction = 3
            } else if (cmd === -1){
                direction++
                if(direction > 3) direction = 0
            }

            let nextX = position.x
            let nextY = position.y

            for(let i = 0; i < cmd; i++){
                nextX += directions[direction][0]
                nextY += directions[direction][1]

                if(block.has(`${nextX},${nextY}`)){
                    break
                }

                position.x = nextX
                position.y = nextY
            }

            max = Math.max(max, position.x * position.x + position.y * position.y)
        }

        return max
    }

}
