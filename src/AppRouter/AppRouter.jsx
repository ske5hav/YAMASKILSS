
import { Route, Routes } from 'react-router-dom';

import NotFound from '../pages/NotFound.jsx';

// Layouts
import Main from '../layouts/Main.jsx';
import AuthLayout from '../layouts/AuthLayout.jsx';

// Authentication
import Protected from '../auth/Protected.jsx';
import Login from '../pages/pages-auth/Login.jsx';
import Signup from '../pages/pages-auth/Signup.jsx';

// Public & Dashboard
import PublicDashboard from '../pages/public/PublicDashboard.jsx';
import Dashboard from '../pages/dashboard/Dashboard.jsx';

// Department Pages
import Departments from '../pages/departments/Departments.jsx';
import DepartmentCreate from '../pages/departments/DepartmentCreate.jsx';
import DepartmentEdit from '../pages/departments/DepartmentEdit.jsx';

// Employee Pages
import Employees from '../pages/employees/Employees.jsx';
import EmployeeCreate from '../pages/employees/EmployeeCreate.jsx';
import EmployeeEdit from '../pages/employees/EmployeeEdit.jsx';
import EmployeeView from '../pages/employees/EmployeeView.jsx';

// Operation Pages
import Operations from '../pages/operations/Operations.jsx';
import OperationCreate from '../pages/operations/OperationCreate.jsx';
import OperationEdit from '../pages/operations/OperationEdit.jsx';

// Skills Matrix Pages
import Matrixboard from '../pages/skills-matrix/Matrixboard.jsx';
import SkillsMatrix from '../pages/skills-matrix/SkillsMatrix.jsx';
import SkillAssessment from '../pages/skills-matrix/SkillAssessment.jsx';
import SkillDetails from '../pages/skills-matrix/SkillDetails.jsx';

// Training Pages
import Training from '../pages/training/Training.jsx';
import TrainingCreate from '../pages/training/TrainingCreate.jsx';
import TrainingFormPage from '../pages/training/TrainingFormPage.jsx';
import TrainingDetails from '../pages/training/TrainingDetails.jsx';

// Training Certificate Pages
import TrainingCertificates from '../pages/training/certificates/TrainingCertificates.jsx';
import CertificatePreview from '../pages/training/certificates/CertificatePreview.jsx';

// Yamazumi Pages
import Yamazumi from '../pages/training/yamazumi/Yamazumi.jsx';
import Yamazuniboard from '../pages/training/yamazumi/Yamazuniboard.jsx';
import Allocation from '../pages/training/yamazumi/Allocation.jsx';


export default function AppRouter() {
  return (
    <Routes>

      {/* Main Application Layout */}
      <Route element={<Main />}>

        {/* Public Dashboard */}
        <Route index element={<PublicDashboard />} />

        {/* Protected Application Routes */}
        <Route element={<Protected />}>

          {/* Dashboard */}
          <Route path="dashboard" element={<Dashboard />} />

          {/* Departments */}
          <Route path="departments" element={<Departments />} />
          <Route path="departments/create" element={<DepartmentCreate />} />

          {/* FIXED: Department Edit Parameter */}
          <Route
            path="departments/edit/:departmentName"
            element={<DepartmentEdit />}
          />

          {/* Employees */}
          <Route path="employees" element={<Employees />} />
          <Route path="employees/create" element={<EmployeeCreate />} />
          <Route path="employees/edit/:id" element={<EmployeeEdit />} />
          <Route path="employees/view/:id" element={<EmployeeView />} />

          {/* Operations */}
          <Route path="operations" element={<Operations />} />
          <Route path="operations/create" element={<OperationCreate />} />
          <Route path="operations/edit/:id" element={<OperationEdit />} />

          {/* Skills Matrix */}
          <Route path="skills-matrix" element={<Matrixboard />} />
          <Route path="skills-matrix/list" element={<SkillsMatrix />} />
          <Route path="skills-matrix/assessment" element={<SkillAssessment />} />
          <Route path="skills-matrix/details/:id" element={<SkillDetails />} />

          {/* Training */}
          <Route path="training" element={<Training />} />
          <Route path="training/create" element={<TrainingCreate />} />
          <Route path="training/edit/:id" element={<TrainingFormPage />} />
          <Route path="training/details/:id" element={<TrainingDetails />} />

          {/* Training Certificates */}
          <Route
            path="training/certificates"
            element={<TrainingCertificates />}
          />

          <Route
            path="training/certificates/:id"
            element={<CertificatePreview />}
          />

          {/* Yamazumi */}
          <Route path="yamazumi" element={<Yamazumi />} />
          <Route path="yamazumi/input" element={<Yamazuniboard />} />
          <Route path="yamazumi/allocation" element={<Allocation />} />

        </Route>
      </Route>

      {/* Authentication Routes */}
      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
      </Route>

      {/* Not Found */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}
