// Shared schedule model for the calculator and the proposal PDF.
// Stage duration (working days) = manual value from project.stageDuration, otherwise the slowest role:
// its days on the stage ÷ (20 working days ÷ 21.7 × 70 % focus × headcount).
// Dependencies: concept → design → working documentation is the critical path; shop drawings, FF&E and
// decoration start after the design project; branding runs from day one and never extends the lead time.
export const AFTER = { concept: null, design: 'concept', working: 'design', shop: 'design', ffe: 'design', decor: 'design', brand: null }
export const PARALLEL = new Set(['brand'])

export function autoDays(stage, { roles, team, stageHours }) {
  let d = 0
  for (const r of roles) {
    if (team?.[r.id]?.on === false) continue
    const h = Number(stageHours?.[stage.id]?.[r.id] || 0)
    const cap = (20 / 21.7) * 0.7 * Math.max(1, Number(team?.[r.id]?.n) || 1)
    if (h) d = Math.max(d, h / cap)
  }
  return Math.max(1, Math.ceil(d))
}

export function buildSchedule(stages, { roles, team, stageHours, stageDuration }) {
  const plain = stages.map((st) => {
    const auto = autoDays(st, { roles, team, stageHours })
    const manual = Number(stageDuration?.[st.id]) || 0
    return { ...st, auto, days: manual > 0 ? manual : auto, manual: manual > 0 }
  })
  const endOf = {}
  const sched = plain.map((st, i) => {
    const dep = AFTER[st.id] === undefined ? plain[i - 1]?.id : AFTER[st.id]
    const start = dep && endOf[dep] != null ? endOf[dep] : 0
    endOf[st.id] = start + st.days
    return { ...st, start, end: start + st.days, parallel: PARALLEL.has(st.id) }
  })
  const totalDays = Math.max(1, ...sched.filter((st) => !st.parallel).map((st) => st.end), 0)
  return { sched, totalDays }
}
