#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
