import LifeTask from "./life_task"
import { rule_B35678_S5678, rule_B3678_S34678, rule_B3_S23 } from "./rules"
import type { TaskOptions } from "./types"


class Task extends LifeTask {

    private count_neighbours = (i: number, j: number) => {
        return  this.get_state_of_cell(i - 1, j - 1) +
                this.get_state_of_cell(i, j - 1) +
                this.get_state_of_cell(i + 1, j - 1) +

                this.get_state_of_cell(i - 1, j) +
                this.get_state_of_cell(i + 1, j) +

                this.get_state_of_cell(i - 1, j + 1) +
                this.get_state_of_cell(i, j + 1) +
                this.get_state_of_cell(i + 1, j + 1)
    }

    protected compute_next_step = () => {
        for (let i = 0; i < this.grid_height; i = i + 1) {
            for (let j = 0; j < this.grid_width; j = j + 1) {
                const cell = this.grid[i][j]
                const state_now = cell.state[this.state_index]
                const neighbours = this.count_neighbours(i, j)
                const next_state = rule_B3_S23(state_now, neighbours) // TODO refactor rule -> attribute, set via constructor
                cell.state[this.next_state_index()] = next_state
                if (state_now !== next_state) {
                    this.paint_stack.push({ state: next_state, square: cell.square })
                }
            }
        }
    }
    
    constructor(options: TaskOptions) {
        super(options)
    }

}

export default Task