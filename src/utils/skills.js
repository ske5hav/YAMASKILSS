import { THRESHOLDS, LEVELS } from '../constants/iluo';
import { OPERATIONS } from '../constants/departments';

export const scoreKey = (empId, op) => `${empId}|${op}`;
export const levelOf = (s) => (s == null ? null : s >= THRESHOLDS.O ? 'O' : s >= THRESHOLDS.U ? 'U' : s >= THRESHOLDS.L ? 'L' : 'I');
export const nextLevel = (l) => (l ? LEVELS[(LEVELS.indexOf(l) + 1) % LEVELS.length] : 'I');
export const taktOf = (t) => t.available / Math.max(1, t.demand);

export function opStats(employees, scores, opName) {
  const c = { I: 0, L: 0, U: 0, O: 0 };
  employees.forEach((e) => { const l = levelOf(scores[scoreKey(e.id, opName)]); if (l) c[l]++; });
  return { ...c, qualified: c.U + c.O, assessed: c.I + c.L + c.U + c.O };
}
export function deptStats(employees, scores, dept) {
  const ops = OPERATIONS.filter((o) => o.dept === dept);
  let total = 0, q = 0, gaps = 0;
  ops.forEach((o) => { const s = opStats(employees, scores, o.name); total += s.assessed; q += s.qualified; gaps += Math.max(0, o.required - s.qualified); });
  return { headcount: employees.filter((e) => e.dept === dept).length, ops: ops.length, coverage: total ? Math.round((q / total) * 100) : 0, gaps };
}
export function empCounts(scores, empId) {
  const c = { I: 0, L: 0, U: 0, O: 0 };
  OPERATIONS.forEach((o) => { const l = levelOf(scores[scoreKey(empId, o.name)]); if (l) c[l]++; });
  return c;
}
export function allocationCounts(allocation) { const c = {}; Object.values(allocation).forEach((op) => { c[op] = (c[op] || 0) + 1; }); return c; }
export function opLoad(times, operators, takt) {
  const n = Math.max(1, operators);
  const va = times.va / n, nn = times.nnva / n, w = times.waste / n, ct = va + nn + w, load = ct / takt;
  const status = operators === 0 ? 'No operator' : load > 1 ? 'Overloaded' : load < 0.7 ? 'Underloaded' : 'Balanced';
  return { va, nn, w, ct, load, status };
}
