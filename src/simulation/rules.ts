import { State } from "./types"

const rule_B3_S23 = (state: number, neighbours: number) => {
    let next_state: number = State.dead
    //S23
    if (state === State.alive && (neighbours === 2 || neighbours === 3)) {
        next_state = State.alive
    }
    //B3
    else if (state === State.dead && neighbours === 3) {
        next_state = State.alive
    }
    return next_state
}

const B35678 = [3, 5, 6, 7, 8]
const S5678 = [5, 6, 7, 8]
const rule_B35678_S5678 = (state: number, neighbours: number) => {
    let next_state: number = State.dead
    if (state === State.alive && S5678.includes(neighbours)) {
        next_state = State.alive
    }
    else if (state === State.dead && B35678.includes(neighbours)) {
        next_state = State.alive
    }
    return next_state
}

 
const B3678 = [3, 6, 7, 8]
const S34678 = [3, 4, 6, 7, 8]
const rule_B3678_S34678 = (state: number, neighbours: number) => {
    let next_state: number = State.dead
    if (state === State.alive && S34678.includes(neighbours)) {
        next_state = State.alive
    }
    else if (state === State.dead && B3678.includes(neighbours)) {
        next_state = State.alive
    }
    return next_state
}

export {
    rule_B3_S23,
    rule_B35678_S5678,
    rule_B3678_S34678
}