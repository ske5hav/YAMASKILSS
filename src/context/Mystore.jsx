import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react';

import { KEYS, LEVEL_SCORE, TAKT } from '../constants/iluo';

import { EMPLOYEES } from '../data/employees';
import { DEPARTMENTS, OPERATIONS } from '../constants/departments';

import { INITIAL_SCORES } from '../data/assessments';
import {
  INITIAL_ALLOCATION,
  INITIAL_TIMES
} from '../data/yamazumi';

import {
  load,
  save,
  remove,
  sessionLoad,
  sessionSave,
  sessionRemove
} from '../utils/storage';

import { sha256 } from '../utils/hash';
import { levelOf, nextLevel, scoreKey } from '../utils/skills';

export const MyStoreContext = createContext(null);


// =====================================
// TRAINING PROGRESS VALIDATION
// =====================================

function normalizeTraining(training) {

  const status = String(training?.status || '')
    .trim()
    .toLowerCase();

  const rawProgress = Number(training?.progress);

  const progress = status === 'completed'
    ? 100
    : Math.min(
        100,
        Math.max(
          0,
          Number.isFinite(rawProgress) ? rawProgress : 0
        )
      );

  return {
    ...training,
    progress
  };
}


// =====================================
// RESTORE LOGGED-IN USER
// =====================================

function restoreUser() {

  const session = load(KEYS.session) || sessionLoad(KEYS.session);

  const users = load(KEYS.users, []);

  const foundUser = session &&
    users.find((user) => user.email === session.email);

  return foundUser
    ? {
        name: foundUser.name,
        email: foundUser.email,
        createdAt: foundUser.createdAt,
        loginAt: session.loginAt
      }
    : null;
}


// =====================================
// MAIN STORE PROVIDER
// =====================================

export function MyStoreProvider({ children }) {

  const saved = useMemo(() => load(KEYS.data), []);

  // =====================================
  // CENTRAL DATA STATES
  // =====================================

  const [user, setUser] = useState(restoreUser);

  const [employees, setEmployees] = useState(
    saved?.employees ?? EMPLOYEES
  );

  const [departments, setDepartments] = useState(
    saved?.departments ?? DEPARTMENTS
  );

  const [operations, setOperations] = useState(
    saved?.operations ?? OPERATIONS
  );

  const [scores, setScores] = useState(
    saved?.scores ?? INITIAL_SCORES
  );

  const [allocation, setAllocation] = useState(
    saved?.allocation ?? INITIAL_ALLOCATION
  );

  const [times, setTimes] = useState(
    saved?.times ?? INITIAL_TIMES
  );

  const [takt, setTakt] = useState(
    saved?.takt ?? TAKT
  );

  const [trainings, setTrainings] = useState(() => {
    const savedTrainings = saved?.trainings ?? [];

    return savedTrainings.map(normalizeTraining);
  });

  // =====================================
  // CERTIFICATE STATE
  // =====================================

  const [certificates, setCertificates] = useState(
    saved?.certificates ?? []
  );


  // =====================================
  // AUTO SAVE ALL DATA
  // =====================================

  useEffect(() => {

    save(KEYS.data, {
      employees,
      departments,
      operations,
      scores,
      allocation,
      times,
      takt,
      trainings,
      certificates
    });

  }, [
    employees,
    departments,
    operations,
    scores,
    allocation,
    times,
    takt,
    trainings,
    certificates
  ]);


  // =====================================
  // AUTHENTICATION
  // =====================================

  const signup = useCallback(async ({ name, email, password }) => {

    const users = load(KEYS.users, []);
    const em = email.trim().toLowerCase();

    if (users.some((u) => u.email === em)) {
      throw new Error('This email is already registered.');
    }

    users.push({
      name: name.trim(),
      email: em,
      hash: await sha256(password),
      createdAt: Date.now()
    });

    save(KEYS.users, users);

  }, []);


  const login = useCallback(async ({ email, password, remember }) => {

    const em = email.trim().toLowerCase();

    const users = load(KEYS.users, []);

    const foundUser = users.find((u) => u.email === em);

    if (!foundUser || foundUser.hash !== await sha256(password)) {
      throw new Error('Incorrect email or password.');
    }

    const session = {
      email: em,
      loginAt: Date.now()
    };

    if (remember) {
      save(KEYS.session, session);
    } else {
      sessionSave(KEYS.session, session);
    }

    setUser({
      name: foundUser.name,
      email: foundUser.email,
      createdAt: foundUser.createdAt,
      loginAt: session.loginAt
    });

  }, []);


  const logout = useCallback(() => {

    remove(KEYS.session);
    sessionRemove(KEYS.session);
    setUser(null);

  }, []);


  // =====================================
  // EMPLOYEE CRUD
  // =====================================

  const addEmployee = useCallback((employee) => {

    setEmployees((previous) => {

      const maxId = previous.reduce((max, item) => {
        const number = Number(String(item.id).replace('EMP', ''));
        return Math.max(max, Number.isFinite(number) ? number : 0);
      }, 0);

      const newEmployee = {
        ...employee,
        id: employee.id || `EMP${String(maxId + 1).padStart(3, '0')}`
      };

      return [...previous, newEmployee];

    });

  }, []);


  const updateEmployee = useCallback((id, updates) => {

    setEmployees((previous) =>
      previous.map((employee) =>
        String(employee.id) === String(id)
          ? { ...employee, ...updates }
          : employee
      )
    );

  }, []);


  const deleteEmployee = useCallback((id) => {

    setEmployees((previous) =>
      previous.filter((employee) => employee.id !== id)
    );

    setAllocation((previous) => {
      const updated = { ...previous };
      delete updated[id];
      return updated;
    });

    setScores((previous) => {
      const updated = { ...previous };

      operations.forEach((operation) => {
        delete updated[scoreKey(id, operation.name)];
      });

      return updated;
    });

    setTrainings((previous) =>
      previous.filter((item) =>
        String(item.employeeId) !== String(id) &&
        String(item.trainerId) !== String(id)
      )
    );

    // Issued certificates are intentionally preserved.
    // They contain a snapshot of employee and training details.

  }, [operations]);


  // =====================================
  // DEPARTMENT CRUD
  // =====================================

  const addDepartment = useCallback((department) => {

    setDepartments((previous) => [
      ...previous,
      department
    ]);

  }, []);


  const updateDepartment = useCallback((name, updates) => {

    const newName = updates.name || name;

    setDepartments((previous) =>
      previous.map((department) =>
        department.name === name
          ? { ...department, ...updates }
          : department
      )
    );

    if (newName !== name) {

      setEmployees((previous) =>
        previous.map((employee) =>
          employee.dept === name
            ? { ...employee, dept: newName }
            : employee
        )
      );

      setOperations((previous) =>
        previous.map((operation) =>
          operation.dept === name
            ? { ...operation, dept: newName }
            : operation
        )
      );

    }

  }, []);


  const deleteDepartment = useCallback((name) => {

    const hasEmployees = employees.some(
      (employee) => employee.dept === name
    );

    const hasOperations = operations.some(
      (operation) => operation.dept === name
    );

    if (hasEmployees || hasOperations) {
      return false;
    }

    setDepartments((previous) =>
      previous.filter((department) => department.name !== name)
    );

    return true;

  }, [employees, operations]);


  // =====================================
  // OPERATION CRUD
  // =====================================

  const addOperation = useCallback((operation) => {

    const operationName = String(operation.name || '').trim();

    if (!operationName) return false;

    const isDuplicate = operations.some(
      (item) =>
        String(item.name || '').trim().toLowerCase() ===
        operationName.toLowerCase()
    );

    if (isDuplicate) return false;

    const maxId = operations.reduce((max, item) => {
      const number = Number(String(item.id).replace('OP', ''));
      return Math.max(max, Number.isFinite(number) ? number : 0);
    }, 0);

    const newOperation = {
      ...operation,
      name: operationName,
      id: operation.id || `OP${String(maxId + 1).padStart(2, '0')}`
    };

    setOperations((previous) => [
      ...previous,
      newOperation
    ]);

    return true;

  }, [operations]);


  const updateOperation = useCallback((id, updates) => {

    const oldOperation = operations.find(
      (item) => String(item.id) === String(id)
    );

    if (!oldOperation) return false;

    const updatedName = String(
      updates.name ?? oldOperation.name
    ).trim();

    if (!updatedName) return false;

    const isDuplicate = operations.some(
      (item) =>
        String(item.id) !== String(id) &&
        String(item.name || '').trim().toLowerCase() ===
        updatedName.toLowerCase()
    );

    if (isDuplicate) return false;

    const updatedOperation = {
      ...oldOperation,
      ...updates,
      name: updatedName
    };

    setOperations((previous) =>
      previous.map((item) =>
        String(item.id) === String(id)
          ? updatedOperation
          : item
      )
    );

    if (oldOperation.name !== updatedName) {

      setScores((previous) => {

        const updatedScores = { ...previous };

        employees.forEach((employee) => {

          const oldKey = scoreKey(
            employee.id,
            oldOperation.name
          );

          const newKey = scoreKey(
            employee.id,
            updatedName
          );

          if (oldKey in updatedScores) {
            updatedScores[newKey] = updatedScores[oldKey];
            delete updatedScores[oldKey];
          }

        });

        return updatedScores;

      });


      setAllocation((previous) => {

        const updated = { ...previous };

        Object.keys(updated).forEach((employeeId) => {
          if (updated[employeeId] === oldOperation.name) {
            updated[employeeId] = updatedName;
          }
        });

        return updated;

      });


      setTimes((previous) => {

        const updated = { ...previous };

        if (previous[oldOperation.name]) {
          updated[updatedName] = previous[oldOperation.name];
          delete updated[oldOperation.name];
        }

        return updated;

      });

    }

    return true;

  }, [operations, employees]);


  const deleteOperation = useCallback((id) => {

    const operation = operations.find(
      (item) => String(item.id) === String(id)
    );

    if (!operation) return false;

    const isAllocated = Object.values(allocation).includes(
      operation.name
    );

    const hasScores = employees.some((employee) =>
      scoreKey(employee.id, operation.name) in scores
    );

    if (isAllocated || hasScores) {
      return false;
    }

    setOperations((previous) =>
      previous.filter(
        (item) => String(item.id) !== String(id)
      )
    );

    setTimes((previous) => {
      const updated = { ...previous };
      delete updated[operation.name];
      return updated;
    });

    return true;

  }, [operations, allocation, employees, scores]);


  // =====================================
  // TRAINING CRUD
  // =====================================

  // CREATE TRAINING
  const addTraining = useCallback((training) => {

    const newTraining = normalizeTraining({
      ...training,
      id: training.id || `TR${Date.now()}`
    });

    setTrainings((previous) => [
      ...previous,
      newTraining
    ]);

    return newTraining;

  }, []);


  // UPDATE TRAINING
  const updateTraining = useCallback((id, updates) => {

    if (id === undefined || id === null) {
      return false;
    }

    setTrainings((previous) => {

      const exists = previous.some(
        (item) => String(item.id) === String(id)
      );

      if (!exists) {
        console.warn('Training not found:', id);
        return previous;
      }

      return previous.map((item) => {

        if (String(item.id) !== String(id)) {
          return item;
        }

        const updatedTraining = {
          ...item,
          ...updates,
          id: item.id
        };

        // Completed status automatically means 100%.
        return normalizeTraining(updatedTraining);

      });

    });

    return true;

  }, []);


  // DELETE TRAINING
  const deleteTraining = useCallback((id) => {

    setTrainings((previous) =>
      previous.filter(
        (item) => String(item.id) !== String(id)
      )
    );

    // Issued certificates are preserved as historical records.

  }, []);


  // =====================================
  // CERTIFICATE MANAGEMENT
  // =====================================

  // GET CERTIFICATE BY TRAINING ID
  const getCertificateByTraining = useCallback((trainingId) => {

    return certificates.find(
      (certificate) =>
        String(certificate.trainingId) === String(trainingId)
    ) || null;

  }, [certificates]);


  // GENERATE CERTIFICATE
  const generateCertificate = useCallback((trainingId) => {

    const training = trainings.find(
      (item) => String(item.id) === String(trainingId)
    );

    if (!training) {
      return {
        success: false,
        message: 'Training record not found.'
      };
    }

    const status = String(training.status || '')
      .trim()
      .toLowerCase();

    const progress = Number(training.progress) || 0;

    if (status !== 'completed' || progress !== 100) {
      return {
        success: false,
        message: 'Certificate is available only after training is completed with 100% progress.'
      };
    }

    // Prevent duplicate certificates.
    const existingCertificate = certificates.find(
      (certificate) =>
        String(certificate.trainingId) === String(trainingId)
    );

    if (existingCertificate) {
      return {
        success: true,
        existing: true,
        certificate: existingCertificate,
        message: 'Certificate already exists.'
      };
    }

    const employee = employees.find(
      (item) =>
        String(item.id) === String(training.employeeId)
    );

    const trainer = employees.find(
      (item) =>
        String(item.id) === String(training.trainerId)
    );

    const operation = operations.find(
      (item) =>
        String(item.name).toLowerCase() ===
        String(training.operationName || '').toLowerCase()
    );

    // Generate next certificate number.
    const currentYear = new Date().getFullYear();

    const maxNumber = certificates.reduce((max, item) => {

      const match = String(item.certificateId || '')
        .match(/YMS-\d{4}-(\d+)/);

      const number = match ? Number(match[1]) : 0;

      return Math.max(max, number);

    }, 0);

    const nextNumber = String(maxNumber + 1).padStart(4, '0');

    const certificateId = `YMS-${currentYear}-${nextNumber}`;

    const newCertificate = {

      id: `CERT-${Date.now()}`,

      certificateId,

      trainingId: training.id,

      employeeId: training.employeeId || '',

      employeeName:
        training.employeeName ||
        employee?.name ||
        'Employee',

      department:
        employee?.dept ||
        training.department ||
        'N/A',

      operationName:
        training.operationName ||
        operation?.name ||
        'N/A',

      trainerId: training.trainerId || '',

      trainerName:
        training.trainerName ||
        trainer?.name ||
        'Training Instructor',

      startDate: training.startDate || '',

      endDate: training.endDate || '',

      completionDate: new Date().toISOString(),

      issueDate: new Date().toISOString(),

      companyName: 'ARYAN APPARELS PVT. LTD.',

      status: 'Issued',

      createdAt: Date.now()

    };

    setCertificates((previous) => [
      ...previous,
      newCertificate
    ]);

    return {
      success: true,
      existing: false,
      certificate: newCertificate,
      message: 'Certificate generated successfully.'
    };

  }, [trainings, certificates, employees, operations]);


  // DELETE CERTIFICATE
  const deleteCertificate = useCallback((certificateId) => {

    setCertificates((previous) =>
      previous.filter(
        (item) =>
          String(item.id) !== String(certificateId) &&
          String(item.certificateId) !== String(certificateId)
      )
    );

  }, []);


  // =====================================
  // SKILLS MATRIX
  // =====================================

  const setScore = useCallback((empId, operation, score) => {

    setScores((previous) => ({
      ...previous,
      [scoreKey(empId, operation)]: score
    }));

  }, []);


  const cycleLevel = useCallback((empId, operation) => {

    setScores((previous) => {

      const key = scoreKey(empId, operation);

      return {
        ...previous,
        [key]: LEVEL_SCORE[nextLevel(levelOf(previous[key]))]
      };

    });

  }, []);


  // =====================================
  // YAMAZUMI
  // =====================================

  const setTime = useCallback((operation, field, value) => {

    setTimes((previous) => ({
      ...previous,
      [operation]: {
        ...previous[operation],
        [field]: Math.max(0, Number(value) || 0)
      }
    }));

  }, []);


  const allocate = useCallback((empId, operation) => {

    setAllocation((previous) => ({
      ...previous,
      [empId]: operation
    }));

  }, []);


  // =====================================
  // RESET
  // =====================================

  const resetData = useCallback(() => {

    setEmployees(EMPLOYEES);
    setDepartments(DEPARTMENTS);
    setOperations(OPERATIONS);
    setScores(INITIAL_SCORES);
    setAllocation(INITIAL_ALLOCATION);
    setTimes(INITIAL_TIMES);
    setTakt(TAKT);
    setTrainings([]);
    setCertificates([]);

  }, []);


  // =====================================
  // CENTRAL STORE VALUE
  // =====================================

  const value = useMemo(() => ({

    user,
    isAuthenticated: !!user,

    signup,
    login,
    logout,

    employees,
    setEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,

    departments,
    setDepartments,
    addDepartment,
    updateDepartment,
    deleteDepartment,

    operations,
    setOperations,
    addOperation,
    updateOperation,
    deleteOperation,

    scores,
    setScore,
    cycleLevel,

    allocation,
    allocate,

    times,
    setTime,

    takt,
    setTakt,

    trainings,
    addTraining,
    updateTraining,
    deleteTraining,

    // Certificate data and functions
    certificates,
    generateCertificate,
    getCertificateByTraining,
    deleteCertificate,

    resetData

  }), [
    user,
    signup,
    login,
    logout,

    employees,
    addEmployee,
    updateEmployee,
    deleteEmployee,

    departments,
    addDepartment,
    updateDepartment,
    deleteDepartment,

    operations,
    addOperation,
    updateOperation,
    deleteOperation,

    scores,
    setScore,
    cycleLevel,

    allocation,
    allocate,

    times,
    setTime,

    takt,

    trainings,
    addTraining,
    updateTraining,
    deleteTraining,

    certificates,
    generateCertificate,
    getCertificateByTraining,
    deleteCertificate,

    resetData
  ]);


  return (
    <MyStoreContext.Provider value={value}>
      {children}
    </MyStoreContext.Provider>
  );

}