
import { OPERATIONS } from '../constants/departments';
import { EMPLOYEES } from './employees';
import { createRng } from '../utils/random';
import { scoreKey } from '../utils/skills';

// ==========================================
// INITIAL GARMENT PRODUCTION SKILL ASSESSMENTS
// ==========================================

// Generate demo skill assessment scores (0-100)
// for every production employee and operation.

function build() {
  const rng = createRng(7);
  const scores = {};

  const clip = (x, a, b) =>
    Math.max(a, Math.min(b, x));

  // Generate skill scores for each employee
  EMPLOYEES.forEach((employee) => {

    const skill =
      38 + employee.exp * 6.5 + rng.gauss(0, 8);

    // Assess operations within the employee's department
    OPERATIONS
      .filter((operation) => operation.dept === employee.dept)
      .forEach((operation) => {

        scores[scoreKey(employee.id, operation.name)] =
          Math.round(
            clip(skill + rng.gauss(0, 7), 5, 98)
          );

      });

    // Some employees also have skills in other departments
    if (rng.next() < 0.45) {

      const otherOperations = OPERATIONS.filter(
        (operation) => operation.dept !== employee.dept
      );

      for (
        let k = 0;
        k < (rng.next() < 0.3 ? 2 : 1);
        k++
      ) {

        const operation = rng.pick(otherOperations);

        scores[scoreKey(employee.id, operation.name)] =
          Math.round(
            clip(skill - 22 + rng.gauss(0, 10), 5, 90)
          );

      }
    }

  });

  // Ensure every production operation has at least
  // two experienced demo trainers with high skill scores.
  OPERATIONS.forEach((operation) => {

    EMPLOYEES
      .filter((employee) => employee.dept === operation.dept)
      .sort((a, b) => b.exp - a.exp)
      .slice(0, 2)
      .forEach((employee) => {

        const key = scoreKey(employee.id, operation.name);

        scores[key] = Math.max(
          scores[key] ?? 0,
          rng.int(86, 96)
        );

      });

  });

  return scores;
}

// Initial skill assessment data for the Skills Matrix
export const INITIAL_SCORES = build();
