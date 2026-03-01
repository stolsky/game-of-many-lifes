import { Container, Graphics, Sprite, type Application } from "pixi.js"
import { random, setup_prng, xmur3, xoshiro128ss } from "pseudo-random-number-generators-ts"

import { PixiTask, type TPixiRenderer } from "simulation-construction-kit"
import { rule_B35678_S5678, rule_B3678_S34678, rule_B3_S23 } from "./rules"
import { State } from "./types"


class Task extends PixiTask {

    private parent?: Application

    private cell_size: number
    private grid_width: number
    private grid_height: number
    private grid: { state: number[], square: Sprite }[][]
    private state_index: number = 0


    private increment_state_index = () => {
        this.state_index = (this.state_index + 1) % 2
    }

    private next_state_index = () => (this.state_index + 1) % 2

    private initialize_grid_randomly = () => {
        if (this.parent) {
            const graphics = new Graphics()
            graphics.rect(0, 0, 20, 20).fill(0xffffff)
            const texture = this.parent.renderer.generateTexture(graphics)
            const sprites = new Container()
            this.parent.stage.addChild(sprites)
            for (let i = 0; i < this.grid_height; i = i + 1) {
                this.grid[i] = []
                for (let j = 0; j < this.grid_width; j = j + 1) {
                    const square = new Sprite(texture)
                    square.x = this.cell_size * j
                    square.y = this.cell_size * i
                    const random_state = random() > 0.9 ? State.alive : State.dead
                    this.grid[i][j] = { state: [random_state, -1], square }
                    sprites.addChild(square)
                }
            }
        }
    }

    private draw_grid = () => {
        if (this.parent) {
            for (let i = 0; i < this.grid_height; i = i + 1) {
                for (let j = 0; j < this.grid_width; j = j + 1) {
                    const cell = this.grid[i][j]
                    const state = cell.state[this.state_index]
                    const color = state === 0 ? 0x000000 : 0xffffff
                    cell.square.tint = color
                }
            }
        }
    }

    private get_state_of_cell = (i: number, j: number) => {
        if (this.grid[i] && this.grid[i][j]) {
            return this.grid[i][j].state[this.state_index]
        }
        else {
            return 0
        }
    }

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

    private compute_next_step = () => {
        for (let i = 0; i < this.grid_height; i = i + 1) {
            for (let j = 0; j < this.grid_width; j = j + 1) {
                const cell = this.grid[i][j]
                const state_now = cell.state[this.state_index]
                const neighbours = this.count_neighbours(i, j)
                cell.state[this.next_state_index()] = rule_B3_S23(state_now, neighbours)
            }
        }
    }
    
    protected render = () => {
        this.draw_grid()
    }

    protected update = (delta_time: number) => {
        this.increment_state_index()
        this.compute_next_step()
    }

    constructor(grid_width: number, grid_height: number, cell_size: number) {
        super()
        this.grid_width = grid_width
        this.grid_height = grid_height
        this.cell_size = cell_size

        const hash = xmur3("GameOfLife")
        setup_prng(xoshiro128ss(hash(), hash(), hash(), hash()))
        this.grid = []
    }

    init = async (renderer: TPixiRenderer) => {
        this.set_frame_rate(20)
        this.parent = renderer.get_renderer()
        this.initialize_grid_randomly()
        this.draw_grid()
        this.state_index = -1
    }

}

export default Task