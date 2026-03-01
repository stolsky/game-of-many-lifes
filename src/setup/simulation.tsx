import { Controls, Page, Visualization } from "simulation-construction-kit"

import GameOfLifeTask from "../simulation/game_of_life_task"

import "./simulation.css"


export default () => {

    const canvas_width = 1200
    const canvas_height = 800
    const cell_size = 4
    const grid_width = canvas_width / cell_size
    const grid_height = canvas_height / cell_size

    return (
        <Page>
            <Visualization
                width={canvas_width} height={canvas_height}
                task={new GameOfLifeTask(grid_width, grid_height, cell_size)}
            />
            <Controls slow_down speed_up multiplier show_time />
        </Page>
    )
}