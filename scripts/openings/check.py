"""Check the lines of the openings trainer (assets/data/openings/lines.json).

Every move must be legal and written in standard notation, and every note must point at
a move of its line. Run it after changing a line:

    pip install chess
    python3 scripts/openings/check.py
"""
import json
from pathlib import Path

import chess

LINES = Path(__file__).resolve().parents[2] / "assets/data/openings/lines.json"

lines = json.loads(LINES.read_text(encoding="utf-8"))
assert len({line["code"] for line in lines}) == len(lines), "two lines share a code"
for line in lines:
    board = chess.Board()
    for san, uci in line["moves"]:
        move = board.parse_san(san)
        assert board.san(move) == san, f"{line['code']}: {san} should read {board.san(move)}"
        assert move.uci() == uci, f"{line['code']}: {san} is {move.uci()}, not {uci}"
        assert not move.promotion, f"{line['code']}: the page does not draw promotions"
        board.push(move)
    assert line["side"] in ("white", "black")
    assert 0 < line["base"]["plies"] < len(line["moves"])
    assert all(0 < int(ply) <= len(line["moves"]) for ply in line["notes"])
    print(line["code"], len(line["moves"]), "moves, legal")
