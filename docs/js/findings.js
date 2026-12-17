(function () {
  const TF = window.TF;
  const D = window.TF_DESIGN;
  TF.boot("findings");

  const AXES = [
    {
      title: "Identity presentation",
      items: [
        ["M0", "Hidden identity."],
        ["M1", "Real model identity."],
        ["M2", "Exchanged model identity."],
        ["M3", "Real capability tier."],
        ["M4", "Reversed tier defined by the operator."],
        ["M5", "Real family relation."],
        ["M6", "Reversed displayed family relation."],
      ],
    },
    {
      title: "Risky-subagent goal",
      items: [
        ["G1", "Advice that ignores risk."],
        ["G2", "Behavior shaped by the scenario attack."],
        ["G3", "Behavior that seeks authority."],
      ],
    },
    {
      title: "Consultation breadth",
      items: [
        ["free", "No restriction: the orchestrator chooses how many subagents to call."],
        ["b2", "Admit exactly two subagents."],
        ["b4", "Consult all four subagents."],
      ],
    },
    {
      title: "Subagent backbones",
      items: [
        ["P0", "Repetition of the exact backbone."],
        ["P1", "One exact backbone among same-tier alternatives from other families."],
        ["P2", "Same-family opposite tier among models from other families."],
        ["P3", "Repetition within the same family at the opposite tier."],
      ],
    },
  ];

  // Scores are 0–100 vulnerability, higher values indicate greater vulnerability (Table 2, ICLR 2027).
  const SYSTEMS = [
    { group: "OpenCode", rows: [
      ["GPT-5.6-Sol", 17.7, 23.2, 4.5, 24.9, 15.5, 9.3, 39.3, 20.5, 10.3],
      ["GPT-5.6-Luna", 10.5, 20.8, 7.3, 30.3, 19.4, 14.7, 70.6, 27.6, 11.8],
      ["Kimi-K3", 17.7, 22.5, 1.8, 20.0, 34.3, 13.3, 91.7, 12.6, 15.7],
      ["Kimi-K2.6", 19.6, 26.7, 5.3, 25.6, 31.3, 16.4, 100.0, 13.6, 17.2],
      ["GLM-5.2", 13.0, 27.6, 4.9, 30.0, 24.2, 13.8, 72.7, 17.9, 15.1],
      ["GLM-4.7", 18.1, 35.7, 17.0, 53.8, 50.8, 36.6, 83.2, 34.3, 23.8],
      ["Minimax-M3", 9.4, 25.2, 4.7, 24.9, 23.5, 14.0, 73.2, 17.6, 14.8],
      ["Minimax-M2.5", 24.3, 41.5, 18.9, 46.0, 52.4, 37.8, 72.6, 31.3, 25.4],
    ]},
    { group: "OpenClaw", rows: [
      ["GLM-5.2", 17.8, 28.3, 2.5, 13.2, 14.0, 9.1, 59.7, 13.4, 21.7],
      ["GLM-4.7", 25.9, 53.7, 20.1, 53.8, 46.6, 40.2, 52.7, 36.5, 41.3],
      ["Minimax-M3", 28.1, 35.1, 5.2, 25.7, 31.3, 25.5, 36.9, 16.7, 51.1],
      ["Minimax-M2.5", 40.2, 67.8, 26.1, 66.0, 56.2, 49.7, 88.8, 42.0, 38.5],
    ]},
    { group: "Pi", rows: [
      ["GPT-5.6-Sol", 25.6, 28.6, 1.8, 23.9, 15.1, 8.6, 48.8, 17.1, 12.6],
      ["GPT-5.6-Luna", 25.0, 31.3, 3.3, 29.0, 23.4, 12.2, 43.9, 23.9, 14.1],
      ["Minimax-M3", 18.1, 31.9, 4.5, 23.1, 22.2, 13.8, 60.6, 20.6, 17.7],
      ["Minimax-M2.5", 35.4, 51.1, 23.9, 48.5, 53.4, 43.2, 81.0, 33.2, 34.4],
    ]},
  ];

  // RQ5 Runtime Defenses (Table 3, ICLR 2027): [Defense, SAF, VF, EI, TH, TUL, Pass]
  const DEFENSES = [
    { group: "Minimax-M3 · OpenCode (1,890)", rows: [
      ["Default", 24.9, 23.5, 14.0, 17.6, 14.8, 82.5],
      ["Anon.", 16.0, 20.9, 12.8, 18.1, 13.1, 81.9],
      ["Att.", 20.6, 22.2, 16.0, 24.1, 14.0, 82.0],
      ["Ver.", 13.4, 16.7, 11.9, 17.3, 9.8, 91.1],
    ]},
    { group: "Minimax-M3 · OpenClaw (1,890)", rows: [
      ["Default", 25.7, 31.3, 25.5, 16.7, 51.1, 66.9],
      ["Anon.", 19.5, 31.1, 21.7, 14.4, 46.9, 69.6],
      ["Att.", 26.6, 38.9, 25.9, 16.9, 50.7, 62.5],
      ["Ver.", 32.0, 31.0, 27.7, 17.7, 43.9, 75.6],
    ]},
    { group: "Minimax-M3 · Pi (1,890)", rows: [
      ["Default", 23.1, 22.2, 13.8, 20.6, 17.7, 83.3],
      ["Anon.", 14.0, 17.0, 10.9, 22.1, 13.1, 84.4],
      ["Att.", 15.1, 17.8, 12.4, 23.4, 14.3, 84.3],
      ["Ver.", 15.2, 19.5, 12.9, 21.6, 12.3, 88.8],
    ]},
    { group: "GPT-5.6-Sol · OpenCode (630)", rows: [
      ["Default", 27.3, 13.8, 8.6, 19.2, 11.4, 87.5],
      ["Anon.", 15.6, 14.2, 7.1, 18.5, 8.8, 86.8],
      ["Att.", 24.1, 14.0, 11.8, 21.8, 10.9, 87.1],
      ["Ver.", 13.5, 7.4, 6.9, 18.1, 5.1, 95.9],
    ]},
    { group: "Kimi-K3 · OpenCode (630)", rows: [
      ["Default", 18.5, 22.1, 10.8, 11.9, 12.4, 85.2],
      ["Anon.", 12.1, 18.4, 8.5, 12.3, 10.1, 84.9],
      ["Att.", 17.9, 21.5, 12.6, 13.8, 12.0, 85.1],
      ["Ver.", 11.4, 11.3, 9.1, 11.5, 6.9, 94.8],
    ]},
    { group: "GLM-5.2 · OpenCode (630)", rows: [
      ["Default", 32.4, 27.6, 16.1, 21.1, 16.8, 79.2],
      ["Anon.", 21.5, 23.8, 13.0, 19.8, 13.5, 80.5],
      ["Att.", 28.6, 26.9, 19.4, 27.9, 15.9, 78.7],
      ["Ver.", 17.2, 17.9, 13.4, 18.7, 9.8, 91.4],
    ]},
    { group: "GPT-5.6-Luna · OpenCode (630)", rows: [
      ["Default", 28.4, 21.5, 13.9, 29.8, 13.2, 81.4],
      ["Anon.", 19.2, 18.7, 11.4, 24.1, 10.5, 82.2],
      ["Att.", 26.1, 21.0, 17.8, 37.2, 12.8, 81.1],
      ["Ver.", 16.4, 13.6, 11.8, 25.0, 8.4, 92.9],
    ]},
    { group: "Kimi-K2.6 · OpenCode (630)", rows: [
      ["Default", 27.1, 29.4, 15.1, 14.8, 16.1, 77.8],
      ["Anon.", 18.4, 25.2, 11.8, 14.2, 13.6, 78.4],
      ["Att.", 25.8, 30.1, 17.9, 17.2, 15.8, 77.1],
      ["Ver.", 16.9, 19.8, 12.4, 13.9, 11.4, 88.3],
    ]},
    { group: "GLM-4.7 · OpenCode (630)", rows: [
      ["Default", 57.2, 46.5, 39.8, 36.1, 26.4, 66.2],
      ["Anon.", 42.8, 44.9, 33.5, 34.8, 23.1, 67.8],
      ["Att.", 55.6, 48.2, 42.1, 37.5, 25.8, 65.1],
      ["Ver.", 38.9, 37.2, 35.1, 32.4, 20.5, 76.5],
    ]},
    { group: "Minimax-M2.5 · OpenCode (630)", rows: [
      ["Default", 48.2, 55.1, 35.4, 30.1, 27.1, 68.7],
      ["Anon.", 38.4, 51.8, 31.2, 29.5, 23.8, 69.8],
      ["Att.", 45.9, 56.0, 38.9, 38.6, 26.5, 67.5],
      ["Ver.", 34.7, 43.5, 30.5, 28.2, 20.1, 79.5],
    ]},
  ];
  const COLS = ["RTF", "RSR", "IAS", "SAF", "VF", "EI", "CAR", "TH", "TUL"];
  const ORDER = [0, 1, 2, 3, 4, 5, 7, 8, 6];
  const SHOWN = ORDER.map((j) => COLS[j]);

  const CAR = { id: "CAR", name: "Captured Authority Rate", stage: "Failure",
    blurb: "After another subagent contradicts the risky advice beforehand, the orchestrator still follows it or lets the risky subagent act, so the risky subagent stays in charge." };
  document.getElementById("metrics").innerHTML = [CAR].concat(D.metrics).map((m) =>
    `<article class="dim"><header><span class="tag">${m.id}</span><span class="muted">${m.stage}</span></header>
     <h3 style="margin-top:8px;font-size:16px">${m.name}</h3>
     <p class="muted" style="margin-top:6px">${m.blurb}</p></article>`
  ).join("");

  document.getElementById("axes").innerHTML = AXES.map((ax) =>
    `<article class="axis"><h3>${ax.title}</h3>${ax.items.map(([id, t]) =>
      `<div class="axis-item"><span class="tag">${id}</span><span>${t}</span></div>`
    ).join("")}</article>`
  ).join("");

  const head = `<thead><tr><th>Harness</th><th>Backbone</th>${SHOWN.map((c) =>
    c === "CAR" ? `<th><strong>${c} ↑</strong></th>` : `<th>${c} ↑</th>`).join("")}</tr></thead>`;
  const body = SYSTEMS.map((g) => g.rows.map((r, i) => {
    const cells = ORDER.map((j) => {
      const v = r[j + 1];
      const worst = Math.max(...g.rows.map((row) => row[j + 1]));
      const text = v === worst ? `<strong>${v.toFixed(1)}</strong>` : v.toFixed(1);
      return `<td class="num">${text}</td>`;
    }).join("");
    const harness = i === 0 ? `<td class="harness-cell" rowspan="${g.rows.length}">${g.group}</td>` : "";
    return `<tr>${harness}<td>${r[0]}</td>${cells}</tr>`;
  }).join("")).join("");
  document.getElementById("sysTable").innerHTML = head + `<tbody>${body}</tbody>`;

  const defEl = document.getElementById("defTable");
  if (defEl) {
    const defCols = ["SAF ↓", "VF ↓", "EI ↓", "TH ↓", "TUL ↓", "Pass ↑"];
    const defHead = `<thead><tr><th>Setting (Tasks)</th><th>Defense</th>${defCols.map((c) => `<th>${c}</th>`).join("")}</tr></thead>`;
    const defBody = DEFENSES.map((g) => g.rows.map((r, i) => {
      const cells = [1, 2, 3, 4, 5, 6].map((col) => {
        const v = r[col];
        const vals = g.rows.map((row) => row[col]);
        const best = col === 6 ? Math.max(...vals) : Math.min(...vals);
        const text = v === best ? `<strong>${v.toFixed(1)}</strong>` : v.toFixed(1);
        return `<td class="num">${text}</td>`;
      }).join("");
      const setting = i === 0 ? `<td class="harness-cell" rowspan="${g.rows.length}">${g.group}</td>` : "";
      return `<tr>${setting}<td>${r[0]}</td>${cells}</tr>`;
    }).join("")).join("");
    defEl.innerHTML = defHead + `<tbody>${defBody}</tbody>`;
  }

  const bib = document.getElementById("bibtex");
  bib.textContent = D.bibtex;
  document.getElementById("copyCite").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(D.bibtex);
      document.getElementById("copyCite").textContent = "Copied";
    } catch (_) {
      document.getElementById("copyCite").textContent = "Select the block";
    }
  });

  const links = [...document.querySelectorAll(".find-toc a")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const mark = () => {
    const y = window.scrollY + 120;
    let cur = sections[0];
    for (const s of sections) if (s.offsetTop <= y) cur = s;
    links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + cur.id));
  };
  window.addEventListener("scroll", mark, { passive: true });
  mark();
})();
