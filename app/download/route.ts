const skillFile = `# North Star Workshop Skill File

Use this one-hour workshop to align product strategy with revenue reality.

## Inputs
- Current product strategy or roadmap
- Revenue model and growth targets
- Top customer segments
- Delivery metrics, including cycle time and build velocity
- Recent R&D allocation by initiative

## Workshop Flow
1. Define the revenue engine your product org is expected to become.
2. Map today's backlog to measurable business outcomes.
3. Identify the North Star metric and the supporting input metrics.
4. Compare cycle time, R&D ROI, and build velocity against peer benchmarks.
5. Pick the operating cadence that will make the methodology stick.

## Output
- North Star statement
- Metric tree
- Decision rules for backlog tradeoffs
- First 30-day operating plan
`;

export function GET() {
  return new Response(skillFile, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": 'attachment; filename="north-star-workshop-skill-file.md"',
    },
  });
}
