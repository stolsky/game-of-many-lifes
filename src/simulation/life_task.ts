import { Application, Color, Container, Graphics, Sprite } from "pixi.js"

import { random, setup_prng, xmur3, xoshiro128ss } from "pseudo-random-number-generators-ts"

import { PixiTask, type TPixiRenderer } from "simulation-construction-kit"

import type { TaskOptions } from "./types"


class LifeTask extends PixiTask {

    private parent?: Application

    protected paint_stack: { state: number, square: Sprite }[]

    private cell_size: number
    private initialize_threshold: number
    protected grid_width: number
    protected grid_height: number
    protected grid: { state: number[], square: Sprite }[][]
    protected state_index: number = 0

    protected increment_state_index = () => {
        this.state_index = (this.state_index + 1) % 2
    }

    protected next_state_index = () => (this.state_index + 1) % 2

    protected get_state_of_cell = (i: number, j: number) => {
        if (this.grid[i] && this.grid[i][j]) {
            return this.grid[i][j].state[this.state_index]
        }
        return 0
    }

    protected compute_next_step = () => {}

    private initialize_grid_randomly = (threshold: number) => {
        if (this.parent) {
            const graphics = new Graphics()
            graphics.rect(0, 0, this.cell_size, this.cell_size).fill(0xffffff)
            const texture = this.parent.renderer.generateTexture(graphics)
            const sprites = new Container()
            this.parent.stage.addChild(sprites)
            for (let i = 0; i < this.grid_height; i = i + 1) {
                this.grid[i] = []
                for (let j = 0; j < this.grid_width; j = j + 1) {
                    const square = new Sprite(texture)
                    square.x = this.cell_size * j
                    square.y = this.cell_size * i
                    const random_state = random() >= threshold ? 1 : 0
                    this.grid[i][j] = { state: [random_state, 0], square }
                    sprites.addChild(square)
                    this.paint_stack.push({ state: random_state, square })
                }
            }
        }
    }

    private draw_grid = () => {
        if (this.parent) {
            while (this.paint_stack.length > 0) {
                const sprite = this.paint_stack.pop()
                if (sprite) {
                    // const color = sprite.state === 0 ? 0x000000 : 0xffffff
                    const value = sprite.state * 255
                    sprite.square.tint = new Color({ r: value, g: value, b: value})
                }
            }
        }
    }

    protected render = () => {
        this.draw_grid()
    }

    protected update = (delta_time: number) => {
        this.compute_next_step()
        this.increment_state_index()
    }

    init = async (renderer: TPixiRenderer) => {
        this.parent = renderer.get_renderer()
        this.initialize_grid_randomly(this.initialize_threshold)
        this.draw_grid()
    }

    constructor(options: TaskOptions) {
        super()
        this.grid_width = options.grid_width
        this.grid_height = options.grid_height
        this.cell_size = options.cell_size
        this.initialize_threshold = options.threshold

        const hash = xmur3(options.seed)
        setup_prng(xoshiro128ss(hash(), hash(), hash(), hash()))
        this.grid = []
        this.paint_stack = []
    }

}

export default LifeTask