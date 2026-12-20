# Design skills

| Copilot command | Use it for |
| --- | --- |
| [`/industrial-design`](industrial-design/SKILL.md) | Warm paper, embossed type, recessed controls and light, narrow readouts. Open [the specimen](industrial-design/specimen.html) locally to try the controls. |
| [`/report-design`](report-design/SKILL.md) | Compact reports and dashboards with a 12-column grid, tables, charts and status colors. |

## Use both skills on another Mac

```sh
gh repo clone theroyakash/skills
cd skills
copilot skill add "$PWD"
```

Keep the clone in place. Copilot reads the skills from that directory. To install just one, copy its entire folder into `~/.copilot/skills/` instead. Both skills use files next to `SKILL.md`, including local fonts.

The fonts retain their original licenses.
