// ============================================================
//  CSS PRACTICE VAULT — DATA STORE
//  All questions and notes live here.
//  Edit via admin.html portal or directly in this file.
// ============================================================

const VAULT_DATA = {

  topics: [
    {
      id: "box-model",
      label: "Topic 01",
      title: "⚔️ Advanced Box Model",
      questions: [
        {
          id: "q1",
          status: "correct",
          text: "Mixed Calculation Trap — What is the final box width & content width?",
          tags: ["mixed calculation", "final box width", "content width", "padding", "border", "content-box"],
          code: `.box {
  width: 200px;
  padding: 10px 20px;   /* top/bottom: 10 | left/right: 20 */
  border: 5px solid;
}`,
          blocks: [
            { type: "label",   content: "Your Answer" },
            { type: "text",    content: "Final box width = <strong>250px</strong> because default is content-box, so box = width + padding + border. Padding left+right = 20+20=40, Border = 5+5=10. Total = 200+40+10 = 250px." },
            { type: "text",    content: "Content width = <strong>200px</strong> because in content-box, <code>width</code> defines only the content area." },
            { type: "calc",    content: "Final box width = 200 + (20+20) + (5+5) = 250px\nContent width   = 200px (content-box default)" },
            { type: "tip",     content: "🔥 Shorthand: <code>padding: 10px 20px</code> → top/bottom = 10, left/right = 20. You caught this perfectly." }
          ]
        },
        {
          id: "q2",
          status: "correct",
          text: "Border-box Confusion — Content width, final box width & total space with margin?",
          tags: ["border-box", "content width", "final box width", "margin", "total space"],
          code: `.box {
  width: 200px;
  padding: 20px;
  border: 10px solid;
  box-sizing: border-box;
}`,
          blocks: [
            { type: "calc", content: "Content width = 200 - (20+20) - (10+10) = 140px\nFinal box width = 200px  (border-box: width IS the box)\nTotal space     = 200 + 15 + 15 = 230px  (margin added outside)" },
            { type: "tip",  content: "📌 In border-box: padding + border are INSIDE the width. Margin is always outside and adds to total space." }
          ]
        },
        {
          id: "q3",
          status: "correct",
          text: "Margin Collapse Trap 🔥 — Parent + Child: what is space from top of page to child?",
          tags: ["margin collapse", "parent child", "top page", "spacing", "vertical"],
          code: `.parent { margin-top: 50px; }
.child  { margin-top: 30px; }`,
          blocks: [
            { type: "text",    content: "Answer: <strong>50px</strong>" },
            { type: "correct", content: "✅ Parent-child margin collapse happens. The child's margin merges with the parent's. Result = max(50, 30) = 50px." },
            { type: "wrong",   content: "❌ Many think: 50 + 30 = 80px — WRONG. Margins collapse, not add." },
            { type: "rule",    content: "⚠️ Condition: No padding/border between parent & child, no overflow, no flex/grid.\nStop collapse with: <code>overflow: hidden</code> or <code>padding-top: 1px</code> on parent." }
          ]
        },
        {
          id: "q4",
          status: "fixed",
          text: "Negative Margin + Layout Shift — Final gap between box1 and box2?",
          tags: ["negative margin", "layout shift", "gap", "boxes", "positive negative combine"],
          code: `.box1 { height: 100px; margin-bottom: 30px; }
.box2 { height: 100px; margin-top: -20px; }`,
          blocks: [
            { type: "wrong",   content: "❌ Your original answer: max(30, -20) = 30px — WRONG" },
            { type: "correct", content: "✅ Correct answer: 30 + (-20) = <strong>10px</strong>" },
            { type: "rule",    content: "🔑 KEY RULE — Margin collapse with mixed signs:\n• Both positive  → take MAX\n• Both negative  → take MOST negative\n• One + one -    → ADD them together" },
            { type: "calc",    content: "30px (margin-bottom) + (-20px margin-top) = 10px gap" }
          ]
        },
        {
          id: "q5",
          status: "correct",
          text: "Auto Margin Centering — Where will the box be & what are left/right margins?",
          tags: ["auto margin", "centering", "left right", "margin calculation", "block element"],
          code: `.container { width: 500px; }
.box       { width: 200px; margin: 0 auto; }`,
          blocks: [
            { type: "calc",  content: "Remaining space = 500 - 200 = 300px\nLeft margin  = 300 / 2 = 150px\nRight margin = 300 / 2 = 150px" },
            { type: "text",  content: "Box is <strong>horizontally centered</strong> inside the container." },
            { type: "tip",   content: "📌 margin: auto works only on block-level elements with a fixed width. Browser splits remaining space equally." },
            { type: "wrong", content: "⚠️ Small slip: you wrote (500-200)/2 = 1500 — just an arithmetic slip. Logic was 100% correct." }
          ]
        },
        {
          id: "q6",
          status: "fixed",
          text: "Overflow Hidden Trick — Will margin collapse happen? What is final spacing from top?",
          tags: ["overflow hidden", "margin collapse", "BFC", "block formatting context", "spacing from top"],
          code: `.parent { margin-top: 50px; overflow: hidden; }
.child  { margin-top: 30px; }`,
          blocks: [
            { type: "correct", content: "✅ Margin collapse: NO — overflow: hidden creates a BFC (Block Formatting Context)." },
            { type: "wrong",   content: "❌ Your spacing answer: 80px — WRONG" },
            { type: "correct", content: "✅ Correct spacing: <strong>50px</strong>" },
            { type: "text",    content: "The child's margin (30px) stays <strong>inside</strong> the parent — it pushes the child within the parent box, not from the top of the page. The parent's margin (50px) is what determines distance from the page top." },
            { type: "calc",    content: "Distance from page top to child = 50px (parent margin)\n                              + 30px (child margin inside parent)\n= Child is 30px from top of parent, but page → parent = 50px" }
          ]
        },
        {
          id: "q7",
          status: "partial",
          text: "Inline vs Block Trap — Will width apply? What happens to padding and border?",
          tags: ["inline element", "width", "padding", "border", "top bottom", "layout flow", "span"],
          code: `span {
  width: 200px;
  padding: 20px;
  border: 5px solid;
}`,
          blocks: [
            { type: "correct", content: "✅ Width: does NOT apply. Inline elements only take content width." },
            { type: "wrong",   content: "❌ Partial mistake: \"top/bottom padding doesn't apply\" — WRONG" },
            { type: "correct", content: "✅ Corrected: Padding applies on ALL 4 sides. Border applies on ALL 4 sides." },
            { type: "rule",    content: "🔑 The REAL behavior of vertical padding/border on inline:\n→ It RENDERS (you can see it visually)\n→ But it does NOT push other elements (doesn't affect layout flow)\n→ May overlap neighboring content instead" },
            { type: "text",    content: "Your phrase <em>\"break the flow\"</em> was also wrong. Vertical padding/border on inline elements don't break flow — they just don't <strong>affect vertical layout positioning</strong>." }
          ]
        },
        {
          id: "q8",
          status: "correct",
          text: "Real Interview Brain Teaser 🔥 — Can 3 boxes fit in one row inside a 300px container?",
          tags: ["interview", "brain teaser", "3 boxes", "fit one row", "container width", "content-box", "block element"],
          code: `.container { width: 300px; }
.box {
  width: 100px;
  padding: 20px;
  border: 5px solid;
}`,
          blocks: [
            { type: "calc",  content: "Each box (content-box default):\n= 100 + (20+20) + (5+5)\n= 100 + 40 + 10\n= 150px\n\n3 boxes = 150 × 3 = 450px\nContainer = 300px → 450 > 300 → ❌ OVERFLOW" },
            { type: "wrong", content: "❌ NO — 3 boxes cannot fit. They need 450px but container is only 300px." },
            { type: "rule",  content: "🔥 BONUS TWIST: Even if the math worked, divs are block-level by default — they'd stack vertically anyway. Need flexbox or inline-block to sit in a row." }
          ]
        }
      ]
    }
  ],

  notes: [
    {
      id: "note1",
      title: "Box Model Golden Rule",
      tag: "Box Model",
      color: "purple",
      content: "Always check <code>box-sizing</code> first. <code>content-box</code> (default) = width is content only. <code>border-box</code> = width includes padding + border. This single property changes ALL your width calculations.",
      pinned: true
    },
    {
      id: "note2",
      title: "Margin Collapse Triggers",
      tag: "Margins",
      color: "yellow",
      content: "Collapse STOPS when parent has: <code>overflow: hidden/auto/scroll</code>, <code>padding-top</code>, <code>border-top</code>, <code>display: flex/grid</code>. Also stops between floated or absolutely positioned elements.",
      pinned: true
    },
    {
      id: "note3",
      title: "Inline Element Cheatsheet",
      tag: "Display",
      color: "green",
      content: "Inline elements: width/height ignored. Vertical margin ignored. Vertical padding + border RENDER but don't affect layout flow. Use <code>display: inline-block</code> to get both behaviors.",
      pinned: false
    },
    {
      id: "note4",
      title: "Flow vs Width — The Universal Rule",
      tag: "Layout",
      color: "red",
      pinned: true,
      content: `<div style="font-size:13px;line-height:1.85">

  <div style="margin-bottom:14px;color:rgba(232,232,240,0.9)">
    Elements <strong style="color:#f76a6a">inside</strong> the normal document flow get
    <strong style="color:#4fddaa">full block width automatically</strong> — the browser handles it.<br>
    Elements <strong style="color:#f76a6a">outside</strong> the flow
    <strong style="color:#ffa050">shrink to fit their content</strong> — you must set width explicitly.
  </div>

  <div style="background:rgba(0,0,0,0.25);border:1px solid rgba(247,106,106,0.25);border-radius:10px;padding:14px 16px;margin-bottom:14px;font-family:'JetBrains Mono',monospace;font-size:12px;text-align:center;line-height:2">
    <span style="color:#4fddaa;font-weight:700">IN FLOW</span>
    <span style="color:#6b6b80;margin:0 10px">→</span>
    <span style="color:#4fddaa">Full Width ✅ (automatic)</span>
    <br>
    <span style="color:#f76a6a;font-weight:700">OUT OF FLOW</span>
    <span style="color:#6b6b80;margin:0 10px">→</span>
    <span style="color:#ffa050">Shrink-to-Content ⚠️ (set it yourself)</span>
  </div>

  <div style="display:flex;flex-direction:column;gap:7px;margin-bottom:14px">

    <div style="display:flex;align-items:center;gap:10px;background:rgba(79,221,170,0.05);border:1px solid rgba(79,221,170,0.15);border-radius:8px;padding:8px 12px">
      <code style="background:rgba(79,221,170,0.12);color:#4fddaa;padding:2px 8px;border-radius:4px;font-size:11px;white-space:nowrap">position: static</code>
      <span style="color:#6b6b80;font-size:11px">default</span>
      <span style="margin-left:auto;color:#4fddaa;font-size:12px;font-weight:700">✅ In Flow → Full Width</span>
    </div>

    <div style="display:flex;align-items:center;gap:10px;background:rgba(79,221,170,0.05);border:1px solid rgba(79,221,170,0.15);border-radius:8px;padding:8px 12px">
      <code style="background:rgba(79,221,170,0.12);color:#4fddaa;padding:2px 8px;border-radius:4px;font-size:11px;white-space:nowrap">position: relative</code>
      <span style="margin-left:auto;color:#4fddaa;font-size:12px;font-weight:700">✅ In Flow → Full Width</span>
    </div>

    <div style="display:flex;align-items:center;gap:10px;background:rgba(79,221,170,0.05);border:1px solid rgba(79,221,170,0.15);border-radius:8px;padding:8px 12px">
      <code style="background:rgba(79,221,170,0.12);color:#4fddaa;padding:2px 8px;border-radius:4px;font-size:11px;white-space:nowrap">position: sticky</code>
      <span style="margin-left:auto;color:#4fddaa;font-size:12px;font-weight:700">✅ In Flow → Full Width</span>
    </div>

    <div style="display:flex;align-items:center;gap:10px;background:rgba(247,106,106,0.05);border:1px solid rgba(247,106,106,0.2);border-radius:8px;padding:8px 12px">
      <code style="background:rgba(247,106,106,0.12);color:#f76a6a;padding:2px 8px;border-radius:4px;font-size:11px;white-space:nowrap">position: absolute</code>
      <span style="margin-left:auto;color:#ffa050;font-size:12px;font-weight:700">❌ Out of Flow → Set width!</span>
    </div>

    <div style="display:flex;align-items:center;gap:10px;background:rgba(247,106,106,0.05);border:1px solid rgba(247,106,106,0.2);border-radius:8px;padding:8px 12px">
      <code style="background:rgba(247,106,106,0.12);color:#f76a6a;padding:2px 8px;border-radius:4px;font-size:11px;white-space:nowrap">position: fixed</code>
      <span style="margin-left:auto;color:#ffa050;font-size:12px;font-weight:700">❌ Out of Flow → Set width!</span>
    </div>

    <div style="display:flex;align-items:center;gap:10px;background:rgba(247,106,106,0.05);border:1px solid rgba(247,106,106,0.2);border-radius:8px;padding:8px 12px">
      <code style="background:rgba(247,106,106,0.12);color:#f76a6a;padding:2px 8px;border-radius:4px;font-size:11px;white-space:nowrap">float: left/right</code>
      <span style="margin-left:auto;color:#ffa050;font-size:12px;font-weight:700">❌ Out of Flow → Set width!</span>
    </div>

    <div style="display:flex;align-items:center;gap:10px;background:rgba(247,106,106,0.05);border:1px solid rgba(247,106,106,0.2);border-radius:8px;padding:8px 12px">
      <code style="background:rgba(247,106,106,0.12);color:#f76a6a;padding:2px 8px;border-radius:4px;font-size:11px;white-space:nowrap">display: inline</code>
      <span style="margin-left:auto;color:#ffa050;font-size:12px;font-weight:700">❌ Out of Flow → Set width!</span>
    </div>

    <div style="display:flex;align-items:center;gap:10px;background:rgba(247,106,106,0.05);border:1px solid rgba(247,106,106,0.2);border-radius:8px;padding:8px 12px">
      <code style="background:rgba(247,106,106,0.12);color:#f76a6a;padding:2px 8px;border-radius:4px;font-size:11px;white-space:nowrap">display: inline-block</code>
      <span style="margin-left:auto;color:#ffa050;font-size:12px;font-weight:700">❌ Out of Flow → Set width!</span>
    </div>

  </div>

  <div style="background:rgba(124,106,247,0.08);border:1px solid rgba(124,106,247,0.25);border-radius:10px;padding:12px 16px;font-family:'JetBrains Mono',monospace;font-size:12px;color:#ccc8ff;line-height:2">
    🔑 <strong style="color:#a89cff">Core Rule:</strong> "Block width" is a <strong>FLOW feature</strong>.<br>
    Stay in flow → width is automatic 🎁<br>
    Leave the flow → set width yourself 🛠️
  </div>

</div>`
    }
  ]

};