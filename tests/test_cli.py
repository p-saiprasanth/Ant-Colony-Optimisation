"""Verify a finite closed tour and every city counted once."""
from pathlib import Path
import math
import re
import subprocess
import tempfile
import unittest


class ACOTests(unittest.TestCase):
    def test_seeded_tour(self):
        source = Path(__file__).resolve().parents[1] / "DAA_project.cpp"
        with tempfile.TemporaryDirectory() as d:
            exe = Path(d) / "aco"
            subprocess.run(["g++", "-std=c++11", "-Wall", "-Wextra", "-Werror",
                            "-O2", str(source), "-o", str(exe)], check=True)
            result = subprocess.run([str(exe)], capture_output=True, text=True,
                                    check=True, timeout=10)
        reported = float(re.search(r"Best tour length: ([\d.e+]+)", result.stdout)[1])
        tour = list(map(int, re.search(r"Best tour order: ([\d ]+)", result.stdout)[1].split()))
        self.assertEqual(sorted(tour), list(range(10)))
        coords = {int(k): (float(x), float(y)) for k, x, y in
                  re.findall(r"(\d+): \(([-\d.]+),([-\d.]+)\)", result.stdout)}
        actual = sum(math.dist(coords[a], coords[b]) for a, b in
                     zip(tour, tour[1:] + tour[:1]))
        self.assertTrue(math.isfinite(reported))
        self.assertAlmostEqual(actual, reported, places=3)
        self.assertGreater(reported, 0)


if __name__ == "__main__":
    unittest.main()
