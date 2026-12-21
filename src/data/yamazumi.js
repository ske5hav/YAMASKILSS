
import { OPERATIONS } from '../constants/departments';
import { EMPLOYEES } from './employees';
import { INITIAL_SCORES } from './assessments';
import { createRng } from '../utils/random';
import { levelOf, scoreKey } from '../utils/skills';

// ==========================================
// INITIAL GARMENT PRODUCTION OPERATOR ALLOCATION
// ==========================================

// Assign qualified operators to production operations.
// U (Independent) and O (Trainer / Expert) operators
// get priority for their department's operations.

function allocate(scores) {
  const rng = createRng(21);

  // Count operators assigned to each production operation
  const count = Object.fromEntries(
    OPERATIONS.map((operation) => [operation.name, 0])
  );

  const alloc = {};

  // Shuffle employees to distribute assignments
  rng.shuffle(EMPLOYEES).forEach((employee) => {

    // Get operations belonging to the employee's department
    const ownOperations = OPERATIONS.filter(
      (operation) => operation.dept === employee.dept
    );

    // Find operations where the employee is qualified
    const qualifiedOperations = ownOperations.filter(
      (operation) =>
        ['U', 'O'].includes(
          levelOf(scores[scoreKey(employee.id, operation.name)])
        )
    );

    // Prefer qualified operations.
    // If no qualified operation exists, use department operations.
    const pool = qualifiedOperations.length
      ? qualifiedOperations
      : ownOperations;

    // Select the operation with the lowest allocated manpower
    const selectedOperation = pool.reduce(
      (best, operation) =>
        count[operation.name] < count[best.name]
          ? operation
          : best,
      pool[0]
    );

    // Save employee allocation
    alloc[employee.id] = selectedOperation.name;

    // Update operation manpower count
    count[selectedOperation.name]++;

  });

  return { alloc, count };
}

// Generate initial operator allocation using skill assessments
const { alloc, count } = allocate(INITIAL_SCORES);

export const INITIAL_ALLOCATION = alloc;

// ==========================================
// INITIAL YAMAZUMI PRODUCTION TIME DATA
// ==========================================

// Operation time breakdown:
// VA    = Value Added Time
// NNVA  = Necessary Non-Value Added Time
// Waste = Non-Value Added / Production Waste
//
// Time is stored as total operation time.
// Per-operator time is calculated by the UI
// using the number of operators allocated.

const rng = createRng(11);

export const INITIAL_TIMES = Object.fromEntries(
  OPERATIONS.map((operation) => {

    // Generate demo total operation time
    const total =
      (60 + rng.next() * 45) *
      Math.max(1, count[operation.name]);

    return [
      operation.name,
      {
        va: Math.round(total * 0.62),
        nnva: Math.round(total * 0.24),
        waste: Math.round(total * 0.14),
      },
    ];

  })
);
