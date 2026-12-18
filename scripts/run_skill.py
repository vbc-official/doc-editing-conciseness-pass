#!/usr/bin/env python3
"""Python runner and input validator for doc-editing-conciseness-pass."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "419",
  "slug": "doc-editing-conciseness-pass",
  "title": "Line-Editing Drafts to Cut Fluff by 30% Without Losing Meaning",
  "description": "Performs surgical line-editing on bloated drafts to cut word count by 25-35%, sharpen verbs, eliminate redundancies, and elevate clarity without stripping substance or voice.",
  "category": "Technical & Business Writing",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Draft Text",
      "detail": "The full text to line-edit."
    },
    {
      "field": "Target Reduction or Limit",
      "detail": "Desired percentage cut (default 25-35%) or exact word/character ceiling."
    },
    {
      "field": "Voice & Audience",
      "detail": "Desired register (technical, executive, conversational) to preserve."
    },
    {
      "field": "Non-Negotiable Content",
      "detail": "Specific quotes, data points, or legal phrasing that must remain intact."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Cut Structural Redundancy and Throat-Clearing",
      "actions": [
        "Delete meta-commentary ('In this section we will discuss...', 'It is important to note that...').",
        "Merge repetitive sentences that restate the same point in slightly different words."
      ]
    },
    {
      "stepTitle": "Compress Wordy Prepositional Phrases and Hedges",
      "actions": [
        "Replace multi-word connectors with single-word equivalents ('due to the fact that' -> 'because', 'in the event that' -> 'if', 'a large number of' -> 'many').",
        "Remove unnecessary qualifiers ('really', 'very', 'actually', 'basically', 'in order to' -> 'to')."
      ]
    },
    {
      "stepTitle": "Activate Verbs and Tighten Subjects",
      "actions": [
        "Eliminate 'There is/are' and 'It is' expletive openings when a concrete subject can act directly.",
        "Convert weak verb + noun pairs ('made an improvement to') into crisp verbs ('improved')."
      ]
    },
    {
      "stepTitle": "Trim Redundant Pairs and Modifiers",
      "actions": [
        "Collapse tautologies ('past history', 'future plans', 'each and every', 'completely eliminate', 'end result').",
        "Replace 10-word descriptions with 1 exact term where appropriate."
      ]
    },
    {
      "stepTitle": "Report Before/After Metrics and Verify Meaning",
      "actions": [
        "Verify that every fact, number, and constraint from the original draft survived intact.",
        "Provide the edited text plus a brief summary showing original vs edited word count and percentage saved."
      ]
    }
  ],
  "rules": [
    "Word-Cut Target: Aim for 25-35% reduction on bloated first drafts; report exact Before/After word counts.",
    "Zero-Loss Invariant: 100% of data points, proper nouns, and logical conditions must remain accurate.",
    "Phrase Compression Map: 'at this point in time' -> 'now'; 'prior to' -> 'before'; 'with regard to' -> 'about'."
  ],
  "pitfalls": [
    "Deleting transition logic so the shortened text reads choppy or abrupt.",
    "Cutting concrete examples or numbers instead of cutting filler words.",
    "Over-editing someone's distinctive voice into robotic telegraphese."
  ],
  "checklist": [
    "Tightly line-edited final text.",
    "Before/After word count comparison and reduction percentage.",
    "All original facts, numbers, and required clauses verified intact.",
    "Filler phrases, tautologies, and weak 'There is/It is' openers removed."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
