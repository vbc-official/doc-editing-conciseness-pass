#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="419"
SKILL_SLUG="doc-editing-conciseness-pass"
REPO_URL="https://github.com/vbc-official/doc-editing-conciseness-pass.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Draft Text" "The full text to line-edit."
  printf '  - %s: %s\n' "Target Reduction or Limit" "Desired percentage cut (default 25-35%) or exact word/character ceiling."
  printf '  - %s: %s\n' "Voice & Audience" "Desired register (technical, executive, conversational) to preserve."
  printf '  - %s: %s\n' "Non-Negotiable Content" "Specific quotes, data points, or legal phrasing that must remain intact."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Tightly line-edited final text."
  printf '%s\n' "2. [ ] Before/After word count comparison and reduction percentage."
  printf '%s\n' "3. [ ] All original facts, numbers, and required clauses verified intact."
  printf '%s\n' "4. [ ] Filler phrases, tautologies, and weak 'There is/It is' openers removed."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Cut Structural Redundancy and Throat-Clearing"
  printf '   - %s\n' "Delete meta-commentary ('In this section we will discuss...', 'It is important to note that...')."
  printf '   - %s\n' "Merge repetitive sentences that restate the same point in slightly different words."
  printf '%s\n' "2. Compress Wordy Prepositional Phrases and Hedges"
  printf '   - %s\n' "Replace multi-word connectors with single-word equivalents ('due to the fact that' -> 'because', 'in the event that' -> 'if', 'a large number of' -> 'many')."
  printf '   - %s\n' "Remove unnecessary qualifiers ('really', 'very', 'actually', 'basically', 'in order to' -> 'to')."
  printf '%s\n' "3. Activate Verbs and Tighten Subjects"
  printf '   - %s\n' "Eliminate 'There is/are' and 'It is' expletive openings when a concrete subject can act directly."
  printf '   - %s\n' "Convert weak verb + noun pairs ('made an improvement to') into crisp verbs ('improved')."
  printf '%s\n' "4. Trim Redundant Pairs and Modifiers"
  printf '   - %s\n' "Collapse tautologies ('past history', 'future plans', 'each and every', 'completely eliminate', 'end result')."
  printf '   - %s\n' "Replace 10-word descriptions with 1 exact term where appropriate."
  printf '%s\n' "5. Report Before/After Metrics and Verify Meaning"
  printf '   - %s\n' "Verify that every fact, number, and constraint from the original draft survived intact."
  printf '   - %s\n' "Provide the edited text plus a brief summary showing original vs edited word count and percentage saved."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Word-Cut Target: Aim for 25-35% reduction on bloated first drafts; report exact Before/After word counts."
  printf '  * %s\n' "Zero-Loss Invariant: 100% of data points, proper nouns, and logical conditions must remain accurate."
  printf '  * %s\n' "Phrase Compression Map: 'at this point in time' -> 'now'; 'prior to' -> 'before'; 'with regard to' -> 'about'."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
