
import { DEPARTMENTS } from '../constants/departments';
import { createRng } from '../utils/random';

// ==========================================
// DEMO GARMENT PRODUCTION EMPLOYEE NAMES
// ==========================================

const FIRST =
  'Amit Rahul Suresh Deepak Manoj Sanjay Vijay Rohit Ajay Pankaj Naveen Sandeep Arun Pradeep Mukesh Ramesh Kunal Sachin Vishal Nitin Priya Anita Sunita Pooja Kavita Neha Rekha Meena Sonia Rajni Geeta Seema Komal Jyoti Ritu'
    .split(' ');

const LAST =
  'Kumar Singh Sharma Yadav Verma Gupta Mishra Chauhan Prasad Jha Thakur Rawat Chaudhary Mehta Nair Reddy Patel Das Roy Pandey Saini Tiwari'
    .split(' ');

// Reference date for demo employee experience
const ASOF = new Date(2026, 11, 19);

// ==========================================
// GENERATE GARMENT PRODUCTION EMPLOYEES
// ==========================================

function build() {
  const rng = createRng(42);
  const used = new Set();

  // Distribute employees across production departments
  // according to department headcount.
  const depts = rng.shuffle(
    DEPARTMENTS.flatMap((department) =>
      Array(department.headcount).fill(department.name)
    )
  );

  return depts.map((dept, i) => {

    // Generate unique employee names
    let name;

    do {
      name = `${rng.pick(FIRST)} ${rng.pick(LAST)}`;
    } while (used.has(name));

    used.add(name);

    // Generate employee experience between approximately
    // 0.3 and 12 years using the existing distribution.
    const u = rng.next();
    const a = 0.3;
    const b = 12;
    const c = 3;
    const f = (c - a) / (b - a);

    const exp = Math.round(
      (
        u < f
          ? a + Math.sqrt(u * (b - a) * (c - a))
          : b - Math.sqrt((1 - u) * (b - a) * (b - c))
      ) * 10
    ) / 10;

    // Calculate employee joining date
    const doj = new Date(
      ASOF.getTime() - exp * 365.25 * 864e5
    )
      .toISOString()
      .slice(0, 10);

    // Generate employee record
    return {
      id: `EMP${String(i + 1).padStart(3, '0')}`,
      name,
      dept,
      shift: rng.pick(['A', 'B', 'C']),
      exp,
      doj,

      // Assign production designation based on experience
      designation:
        exp < 1
          ? 'Trainee Operator'
          : exp >= 6
            ? 'Senior Operator'
            : 'Production Operator',
    };

  });
}

// Initial demo employee data
export const EMPLOYEES = build();
