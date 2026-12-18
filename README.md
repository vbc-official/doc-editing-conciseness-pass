# Line-Editing Drafts to Cut Fluff by 30% Without Losing Meaning (Biên tập rút gọn bản nháp 30% từ ngữ mà vẫn giữ nguyên ý nghĩa)

> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-editing-conciseness-pass` | **License:** MIT

- **EN:** Performs surgical line-editing on bloated drafts to cut word count by 25-35%, sharpen verbs, eliminate redundancies, and elevate clarity without stripping substance or voice.
- **VI:** **Biên tập rút gọn bản nháp 30% từ ngữ mà vẫn giữ nguyên ý nghĩa** - Thực hiện biên tập từng dòng trên bản nháp dài dòng để cắt giảm 25-35% số từ, làm sắc động từ, loại bỏ trùng lặp và tăng độ rõ ràng mà không mất chất.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Line-Editing Drafts to Cut Fluff by 30% Without Losing Meaning** (**Biên tập rút gọn bản nháp 30% từ ngữ mà vẫn giữ nguyên ý nghĩa**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Tightening an AI-generated or first-draft document that feels wordy, repetitive, or slow.
- Fitting an article, proposal, or executive memo under a strict word or page limit.
- Polishing high-stakes copy before publication or executive review.

**Sample Prompts (EN / VI):**
- *"Use `doc-editing-conciseness-pass` to execute Line-Editing Drafts to Cut Fluff by 30% Without Losing Meaning for my current project."*
- *"Áp dụng skill `doc-editing-conciseness-pass` (Biên tập rút gọn bản nháp 30% từ ngữ mà vẫn giữ nguyên ý nghĩa) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Line-Editing Drafts to Cut Fluff by 30% Without Losing Meaning."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Every word must earn its keep: delete filler phrases, redundant modifiers, and throat-clearing intros.
- Preserve substance and voice: cutting fluff means removing friction, never deleting nuance, evidence, or personality.
- Strong verbs and nouns beat weak adjectives and adverbs.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Draft Text** | The full text to line-edit. |
| **Target Reduction or Limit** | Desired percentage cut (default 25-35%) or exact word/character ceiling. |
| **Voice & Audience** | Desired register (technical, executive, conversational) to preserve. |
| **Non-Negotiable Content** | Specific quotes, data points, or legal phrasing that must remain intact. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Draft Text": "<The full text to line-edit.>",
  "Target Reduction or Limit": "<Desired percentage cut (default 25-35%) or exact>",
  "Voice & Audience": "<Desired register (technical, executive, conversa>",
  "Non-Negotiable Content": "<Specific quotes, data points, or legal phrasing >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Cut Structural Redundancy and Throat-Clearing
  - Delete meta-commentary ('In this section we will discuss...', 'It is important to note that...').
  - Merge repetitive sentences that restate the same point in slightly different words.

### Step 2: Compress Wordy Prepositional Phrases and Hedges
  - Replace multi-word connectors with single-word equivalents ('due to the fact that' -> 'because', 'in the event that' -> 'if', 'a large number of' -> 'many').
  - Remove unnecessary qualifiers ('really', 'very', 'actually', 'basically', 'in order to' -> 'to').

### Step 3: Activate Verbs and Tighten Subjects
  - Eliminate 'There is/are' and 'It is' expletive openings when a concrete subject can act directly.
  - Convert weak verb + noun pairs ('made an improvement to') into crisp verbs ('improved').

### Step 4: Trim Redundant Pairs and Modifiers
  - Collapse tautologies ('past history', 'future plans', 'each and every', 'completely eliminate', 'end result').
  - Replace 10-word descriptions with 1 exact term where appropriate.

### Step 5: Report Before/After Metrics and Verify Meaning
  - Verify that every fact, number, and constraint from the original draft survived intact.
  - Provide the edited text plus a brief summary showing original vs edited word count and percentage saved.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Word-Cut Target: Aim for 25-35% reduction on bloated first drafts; report exact Before/After word counts.
- Zero-Loss Invariant: 100% of data points, proper nouns, and logical conditions must remain accurate.
- Phrase Compression Map: 'at this point in time' -> 'now'; 'prior to' -> 'before'; 'with regard to' -> 'about'.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Deleting transition logic so the shortened text reads choppy or abrupt.
- [!] Cutting concrete examples or numbers instead of cutting filler words.
- [!] Over-editing someone's distinctive voice into robotic telegraphese.

### Verification Checklist
- [ ] Tightly line-edited final text.
- [ ] Before/After word count comparison and reduction percentage.
- [ ] All original facts, numbers, and required clauses verified intact.
- [ ] Filler phrases, tautologies, and weak 'There is/It is' openers removed.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/doc-editing-conciseness-pass.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\doc-editing-conciseness-pass` (Windows) or `~/.gemini/config/plugins/doc-editing-conciseness-pass` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/doc-editing-conciseness-pass/` into `.agents/skills/doc-editing-conciseness-pass` or `.claude/skills/doc-editing-conciseness-pass`.

### Repository Layout / Cấu trúc tệp
```text
doc-editing-conciseness-pass/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/doc-editing-conciseness-pass/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
