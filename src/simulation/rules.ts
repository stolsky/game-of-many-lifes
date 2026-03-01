const rule_B3_S23 = (state: number, neighbours: number) => {
    let next_state: number = 0
    //S23
    if (state === 1 && (neighbours === 2 || neighbours === 3)) {
        next_state = 1
    }
    //B3
    else if (state === 0 && neighbours === 3) {
        next_state = 1
    }
    return next_state
}

const B35678 = [3, 5, 6, 7, 8]
const S5678 = [5, 6, 7, 8]
const rule_B35678_S5678 = (state: number, neighbours: number) => {
    let next_state: number = 0
    if (state === 1 && S5678.includes(neighbours)) {
        next_state = 1
    }
    else if (state === 0 && B35678.includes(neighbours)) {
        next_state = 1
    }
    return next_state
}

 
const B3678 = [3, 6, 7, 8]
const S34678 = [3, 4, 6, 7, 8]
const rule_B3678_S34678 = (state: number, neighbours: number) => {
    let next_state: number = 0
    if (state === 1 && S34678.includes(neighbours)) {
        next_state = 1
    }
    else if (state === 0 && B3678.includes(neighbours)) {
        next_state = 1
    }
    return next_state
}

export {
    rule_B3_S23,
    rule_B35678_S5678,
    rule_B3678_S34678
}