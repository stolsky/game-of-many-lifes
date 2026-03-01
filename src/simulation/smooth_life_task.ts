import LifeTask from "./life_task"
import type { TaskOptions } from "./types"


class Task extends LifeTask {

    private inner_kernel = [
        [-1, -1], [0, -1], [1, -1],
        [-1, 0], [0, 0], [1, 0],
        [-1, 1], [0, 1], [1, 1]
    ]
    private calculate_inner_kernel = (i: number, j: number) => {
        let sum = 0
        this.inner_kernel.forEach((position) => {
            sum = sum + this.get_state_of_cell(i + position[0], j + position[1])
        })
        return sum / this.inner_kernel.length
    }

    private outer_kernel =[
        [-2, -5], [-1, -5], [0, -5], [1, -5], [2, -5],
        [-3, -4], [-2, -4], [-1, -4], [0, -4], [1, -4], [2, -4], [3, -4],
        [-4, -3], [-3, -3], [-2, -3], [-1, -3], [0, -3], [1, -3], [2, -3], [3, -3], [4, -3],
        [-5, -2], [-4, -2], [-3, -2], [-2, -2], [-1, -2], [0, -2], [1, -2], [2, -2], [3, -2], [4, -2], [5, -2],

        [-5, -1], [-4, -1], [-3, -1], [-2, -1], [2, -1], [3, -1], [4, -1], [5, -1],
        [-5, 0], [-4, 0], [-3, 0], [-2, 0], [2, 0], [3, 0], [4, 0], [5, 0],
        [-5, 1], [-4, 1], [-3, 1], [-2, 1], [2, 1], [3, 1], [4, 1], [5, 1],

        [5, 2], [4, 2], [3, 2], [2, 2], [1, 2], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2],
        [4, 3], [3, 3], [2, 3], [1, 3], [0, 3], [1, 3], [2, 3], [3, 3], [4, 3],
        [3, 4], [2, 4], [1, 4], [0, 4], [1, 4], [2, 4], [3, 4],
        [2, 5], [1, 5], [0, 5], [1, 5], [2, 5]
    ]
    private calculate_outer_kernel = (i: number, j: number) => {
        let sum = 0
        this.outer_kernel.forEach((position) => {
            sum = sum + this.get_state_of_cell(i + position[0], j + position[1])
        })
        return sum / this.outer_kernel.length
    }

    private sigmoid = (x: number) => 1 / (1 + Math.exp(-x))

    private calculate_growth = (outer_kernel: number, inner_kernel: number) => {
        if (inner_kernel >= 0.4 && outer_kernel > 0.25 && outer_kernel < 0.45) {
            return 1
        }
        else if (inner_kernel < 0.4 && outer_kernel > 0.25 && outer_kernel < 0.4) {
            return 1
        }
        return 0
    }

    protected compute_next_step = () => {
        for (let i = 0; i < this.grid_height; i = i + 1) {
            for (let j = 0; j < this.grid_width; j = j + 1) {
                const cell = this.grid[i][j]
                const state_now = cell.state[this.state_index]
                // if (state_now > 0) {

                    const outer_kernel = this.calculate_outer_kernel(i, j)
                    const inner_kernel = this.calculate_inner_kernel(i, j)
                    const next_state = this.calculate_growth(outer_kernel, inner_kernel)
                    // const next_state = this.sigmoid(outer_kernel)

                    cell.state[this.next_state_index()] = next_state
                    if (state_now !== next_state) {
                        this.paint_stack.push({ state: next_state, square: cell.square })
                    }
                // }
                
            }
        }
    }

    constructor(options: TaskOptions) {
        super(options)
        this.set_frame_rate(20)
    }

}

export default Task