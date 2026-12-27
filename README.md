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

The C++ source compiled and ran successfully with GCC; the default seeded run reported a best tour length of about 33.3477. This is an experimental result, not proof of a globally optimal route. The browser implementation was reviewed statically; interactive browser testing remains outstanding. The model uses straight-line distances and does not account for road networks, travel times, vehicle capacities or traffic.
