# Ant Colony Optimization — Route Planning

Academic Design and Analysis of Algorithms project exploring Ant Colony Optimization (ACO), a probabilistic metaheuristic for finding short tours in a small Travelling Salesperson Problem (TSP).

## Two implementations

| File | Purpose |
| --- | --- |
| `DAA_project.cpp` | C++11 TSP simulation using Euclidean distances, pheromone and heuristic matrices, randomized ant tours, evaporation and deposits |
| `ACO.html` | Interactive, standalone HTML/CSS/JavaScript delivery-route visualization |
| `DAA report.docx` | Academic report |
| `DAA PPT.pptx` | Presentation slides |

The C++ implementation runs a fixed-seed experiment with 10 cities, 20 ants and 200 iterations by default. It reports the best tour found, its length and coordinate order; the iteration log shows convergence. The browser demo lets users add points, run the visualization and reset the canvas.

## Run locally

### C++ simulation (GCC)

```bash
g++ -std=c++11 DAA_project.cpp -O2 -o aco
./aco
```

Parameters such as ant count, iteration count, pheromone importance and evaporation are defined near the top of the source file. The implementation uses GCC's `bits/stdc++.h`.

### Browser visualization

Open `ACO.html` in a modern browser. Click to add two or more distinct points, then select **Run** to view the evolving route. Use **Reset** before running a new experiment.

## Verification and limitations

The C++ program uses standard headers, validates parameters and distinct finite coordinates, and rejects invalid results. The browser demo avoids duplicate points, prevents overlapping runs, clears old routes when new points are added, and cancels an active run safely when Reset is pressed. It also reports the best distance and iteration progress.

Run reproducible tests (Python 3 and G++ for the CLI; Node.js 18+ for the simulated browser event loop):

```bash
python tests/test_cli.py -v
node --test tests/test_ui.js
```

The C++ test checks that a finite closed tour visits every sample city exactly once and independently verifies its length. JavaScript tests use a simulated canvas and event loop to check duplicate points, route recalculation and asynchronous cancellation; actual browser rendering is not independently verified by those tests. The result is heuristic, not proof of a globally optimal route. The model uses straight-line distances and does not account for road networks, travel times, vehicle capacities or traffic.
