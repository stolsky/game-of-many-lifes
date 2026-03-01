import { Controls, Page, Visualization } from "simulation-construction-kit"

import GameOfLifeTask from "../simulation/game_of_life_task"
import SmoothLifeTask from "../simulation/smooth_life_task"

import "./simulation.css"


export default () => {

    const canvas_width = 800
    const canvas_height = 800
    const cell_size = 4
    const grid_width = canvas_width / cell_size
    const grid_height = canvas_height / cell_size

    return (
        <Page>
            <div class="Layout">
                {/* <Visualization
                    width={canvas_width} height={canvas_height}
                    task={new GameOfLifeTask({
                        seed: `${Date.now()}`, // "Game of Life",
                        grid_width, grid_height, cell_size,
                        threshold: 0.9
                    })}
                /> */}
                <Visualization
                    width={canvas_width} height={canvas_height}
                    task={new SmoothLifeTask({
                        seed: `${Date.now()}`, // "Smooth Life",
                        grid_width, grid_height, cell_size,
                        threshold: 0.7
                    })}
                />
            </div>
            <Controls slow_down speed_up multiplier show_time />
        </Page>
    )
}