# Ant Colony Optimization

An academic route-planning project exploring Ant Colony Optimization (ACO) for a small Travelling Salesperson Problem. Includes a C++ simulation and an interactive browser visualization.

## Features

- Randomized ant tours, pheromone updates and evaporation.
- Fixed-seed simulation with Euclidean distances and best-tour reporting.
- Interactive route visualization with custom points, iteration progress and reset.

## Tech Stack

C++11 · HTML · CSS · JavaScript · ACO

## Getting Started

**C++ simulation**

```bash
g++ -std=c++11 -Wall -Wextra DAA_project.cpp -O2 -o aco
./aco
```

**Browser visualization:** open [ACO.html](ACO.html), add distinct points, then select Run.

## Testing

```bash
python tests/test_cli.py -v
node --test tests/test_ui.js
```

The CLI test verifies a valid closed tour and its distance; three simulated canvas/event-loop tests cover point selection, reset and recalculation. Browser rendering has not been independently verified. The route is heuristic, not a guaranteed optimum.

## Project Resources

- [Academic report](DAA%20report.docx)
- [Presentation](DAA%20PPT.pptx)
