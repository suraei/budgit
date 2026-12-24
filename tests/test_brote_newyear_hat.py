"""R-1518: Brote's 2027 party hat, 27 Dec 2026 to 6 Jan 2027 (both included, local date). The node tests drive the real sprites.js."""
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FLOAT = ROOT / "tools/brote/float"
PLUGIN = ROOT / "plugin"


class NewYearHatNodeTest(unittest.TestCase):
    def test_node_suite(self):
        r = subprocess.run(["node", "--test", str(FLOAT / "newyear.test.mjs")], capture_output=True, text=True, timeout=600)
        self.assertEqual(r.returncode, 0, r.stdout[-4000:] + r.stderr[-1000:])
        self.assertIn("fail 0", r.stdout)


class NewYearHatShippedTest(unittest.TestCase):
    def test_every_shipped_copy_has_the_hat(self):
        for rel in ("hooks/brote-client.js", "float/src/sprites.js", "float/Brote.app/Contents/Resources/sprites.js"):
            t = (PLUGIN / rel).read_text()
            self.assertIn("function hatOn(", t, rel)
            self.assertIn("'ny'", t, rel)


if __name__ == "__main__":
    unittest.main()
