"""Readable, non-executable review queue for a GitHub Actions run."""
import json
from pathlib import Path

state = json.loads(Path("data/checks.json").read_text())
print("# AI Pass daily check", state["lastRun"])
print("\nOnly selected terms were tested. A match does not confirm personal eligibility.\n")
print("| Program | Terms page | Application | Expected facts | Status |")
print("| --- | --- | --- | --- | --- |")
for name, row in state["programs"].items():
    status = row.get("hold") or ("Expired" if row.get("expired") else "Listed")
    print("|", " | ".join([name, row["source"], row["application"], row["terms"], status]), "|")
print("\n## Discovery\n")
for provider, status in state["discovery"].items():
    print("-", provider, status)
print("\n## Student benefits\n")
for _, _, benefit in state["pack"].values():
    print("-", benefit)
print("\n## Links to review\n")
for url in state["leads"]:
    print("-", url)
if not state["leads"]:
    print("No matching headlines found on available feeds.")
