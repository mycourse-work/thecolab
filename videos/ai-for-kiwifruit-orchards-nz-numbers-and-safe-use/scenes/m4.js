import { makeScenes } from './shared.js';
const spec = {
  "title": "Can you trust an AI budget?",
  "subtitle": "Check orchard numbers. Protect the records.",
  "lesson": 4,
  "plate": "checking-figures",
  "scenes": [
    {
      "kind": "hero",
      "heading": "Can you trust an AI budget?",
      "items": []
    },
    {
      "kind": "paper",
      "heading": "Start with the original table",
      "items": [
        [
          "Source",
          "Zespri Kiwiflier, June 2025"
        ],
        [
          "Example",
          "Gold3, 2024/25 actual"
        ]
      ]
    },
    {
      "kind": "split",
      "heading": "Per gross submit tray",
      "items": [
        [
          "Revenue",
          "$17.56 per tray"
        ],
        [
          "Deduction",
          "$5.75 per tray"
        ]
      ],
      "plate": "packing-trays"
    },
    {
      "kind": "compare",
      "heading": "Subtract the post-harvest costs",
      "items": [
        [
          "Calculation",
          "$17.56 − $5.75"
        ],
        [
          "OGR",
          "$11.81 per tray"
        ]
      ]
    },
    {
      "kind": "paper",
      "heading": "Convert using productive area",
      "items": [
        [
          "Yield",
          "14,469 trays per productive hectare"
        ],
        [
          "Check",
          "$11.81 × 14,469"
        ]
      ]
    },
    {
      "kind": "compare",
      "heading": "Compare with the source",
      "items": [
        [
          "Recalculated",
          "$170,878.89/ha"
        ],
        [
          "Published",
          "$170,933/ha"
        ]
      ]
    },
    {
      "kind": "paper",
      "heading": "OGR is not cash profit",
      "items": [
        [
          "Budget",
          "Include remaining growing costs"
        ],
        [
          "Check",
          "Avoid deducting charges twice"
        ]
      ]
    },
    {
      "kind": "doc",
      "heading": "Use the same basis",
      "items": [
        [
          "Total return",
          "Rate × matching tray count"
        ],
        [
          "Return per hectare",
          "Total ÷ matching productive hectares"
        ]
      ]
    },
    {
      "kind": "paper",
      "heading": "Keep unknowns visible",
      "items": [
        [
          "Blank",
          "Not recorded"
        ],
        [
          "Forecast",
          "Separate from actual"
        ]
      ]
    },
    {
      "kind": "split",
      "heading": "Private records stay out",
      "items": [
        [
          "Keep out",
          "Worker records"
        ],
        [
          "Keep out",
          "Private grower returns"
        ]
      ],
      "plate": "orchard-policy",
      "crop": [0.34, 0, 0.66, 1]
    },
    {
      "kind": "compare",
      "heading": "Ask for a blank template",
      "items": [
        [
          "Keep out",
          "Signed contract"
        ],
        [
          "Safer request",
          "Blank fee comparison table"
        ]
      ]
    },
    {
      "kind": "paper",
      "heading": "Privacy Act 2020",
      "items": [
        [
          "OPC guidance",
          "Assess privacy risks"
        ],
        [
          "Approval",
          "Check provider and intended use"
        ]
      ]
    },
    {
      "kind": "doc",
      "heading": "Write the orchard policy",
      "items": [
        [
          "Approved jobs",
          "Templates and approved notes"
        ],
        [
          "Restricted records",
          "Confirm authority before sharing"
        ]
      ]
    },
    {
      "kind": "paper",
      "heading": "Check before acting",
      "items": [
        [
          "Numbers",
          "Source, units and calculation"
        ],
        [
          "Sprays and rules",
          "Label, plan and official requirements"
        ]
      ]
    },
    {
      "kind": "paper",
      "heading": "If a mistake slips through",
      "items": [
        [
          "Stop",
          "Hold the draft or decision"
        ],
        [
          "Report",
          "Tell the responsible person"
        ]
      ]
    },
    {
      "kind": "end",
      "heading": "Before you use an AI answer",
      "items": [
        [
          "Source",
          "Check the original"
        ],
        [
          "Data",
          "Share within approval"
        ],
        [
          "Review",
          "A person decides"
        ]
      ]
    }
  ]
};
export const PLATES=['checking-figures','orchard-policy','packing-trays'];
export const SCENES=makeScenes(spec);
