import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
