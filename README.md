# 🔴 YaMaSkill – Manufacturing Skills Management ERP

### Smart Workforce Management | Skills Matrix | ILUO Assessment | Training | Workload | Yamazumi

<p align="center">
  <strong>A Modern Manufacturing Workforce & Skills Management Platform</strong>
</p>

---

## 📌 1. Project Introduction

**YaMaSkill** is a modern Manufacturing Skills Management ERP application designed to help manufacturing organizations manage their workforce capabilities, employee skills, departments, operations, training activities, and workload distribution.

The main objective of YaMaSkill is to provide a centralized platform where manufacturing managers can monitor employee competencies, evaluate skill levels, identify skill gaps, organize training programs, and improve workforce utilization.

In manufacturing industries, employee skills and operational efficiency play an important role in production quality and productivity. YaMaSkill aims to make these activities easier through a structured and user-friendly digital system.

### Project Information

| Detail | Description |
|---|---|
| Project Name | YaMaSkill |
| Project Type | Manufacturing Skills Management ERP |
| Application | Web Application |
| Frontend | React.js |
| Language | JavaScript |
| UI Technology | JSX and CSS3 |
| Build Tool | Vite |
| Routing | React Router |
| State Management | Context API |
| Version Control | Git |
| Code Hosting | GitHub |
| Development Status | Under Development |

---

## 🎯 2. Project Objectives

The primary objectives of YaMaSkill are:

1. Digitize employee skill management.
2. Maintain centralized employee records.
3. Organize employees department-wise.
4. Manage manufacturing operations.
5. Evaluate employee skills using ILUO levels.
6. Identify employee skill gaps.
7. Track employee training and development.
8. Generate and manage training certificates.
9. Monitor workforce workload distribution.
10. Visualize operation workload through Yamazumi.
11. Improve workforce planning and utilization.
12. Support better manufacturing management decisions.

---

## 🛠️ 3. Technology Stack

### Frontend Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layouts |
| JavaScript ES6+ | Application logic |
| React.js | Component-based UI development |
| JSX | Writing UI structures inside JavaScript |
| React Router DOM | Application navigation and routing |
| Context API | Global state management |
| Vite | Frontend development server and build tool |

### Development Tools

| Tool | Purpose |
|---|---|
| Visual Studio Code | Code editor |
| Git | Version control |
| GitHub | Repository hosting |
| npm | Package management |
| Browser DevTools | Debugging and testing |

*Note: The exact installed package versions and complete dependency list should be taken from package.json.*

---

## 🧩 4. Application Modules & Features

### 4.1 Dashboard Module

The Dashboard provides an overview of the manufacturing workforce and skill management activities.

**Key features:**

- Manufacturing management overview.
- Employee statistics.
- Department information.
- Skill-related insights.
- Training-related information.
- Workload overview.
- Summary cards and visual indicators.

**Purpose:** Help management understand important workforce information from a centralized dashboard.

### 4.2 Employee Management Module

The Employee Management module handles employee information and records.

**Key features:**

- Employee listing.
- Create new employee.
- Edit employee information.
- View employee details.
- Employee profile cards.
- Employee tables.
- Employee-wise skill information.

**Purpose:** Maintain organized employee records for manufacturing workforce management.

### 4.3 Department Management Module

The Department Management module organizes the manufacturing workforce into departments.

**Key features:**

- Department listing.
- Create department.
- Edit department.
- Department information.
- Department-wise employee organization.

**Purpose:** Provide structured department management and help organize manufacturing operations.

### 4.4 Operation Management Module

The Operation Management module manages manufacturing operations and their associated information.

**Key features:**

- Operation listing.
- Create operation.
- Edit operation.
- Operation cards.
- Operation tables.
- Operation-wise skill management.

**Purpose:** Organize manufacturing activities and connect workforce skills with operational requirements.

### 4.5 Skills Matrix Module

The Skills Matrix is one of the major modules of YaMaSkill.

It helps visualize employee competencies and skill levels across different manufacturing operations.

**Key features:**

- Skills Matrix dashboard.
- Employee skill assessment.
- Skill details.
- Skill distribution.
- Skill level visualization.
- Employee-wise skill tracking.
- Operation-wise skill information.
- Skill assessment records.

**Purpose:** Help management identify skilled employees and understand where additional training is required.

### 4.6 ILUO Skill Assessment

YaMaSkill includes an ILUO-based skill assessment structure.

ILUO is used as a framework for categorizing employee skill proficiency.

| Level | General Interpretation |
|---|---|
| I | Initial learning / basic exposure |
| L | Learning and developing the skill |
| U | Able to perform independently |
| O | Expert-level proficiency / able to guide others |

**Assessment objectives:**

- Evaluate employee competencies.
- Identify skill development requirements.
- Monitor skill progression.
- Support training decisions.
- Improve operation-wise skill visibility.

*The exact assessment criteria and scoring rules should follow the organization's approved ILUO policy.*

### 4.7 Training Management Module

The Training Management module supports employee training activities and development tracking.

**Key features:**

- Training dashboard/listing.
- Create training.
- Edit training information.
- Training details.
- Training records.
- Training-related employee information.
- Training certificates.
- Certificate preview.

**Purpose:** Maintain training information and support continuous employee skill development.

### 4.8 Training Certificate Module

The certificate module supports training certificate management.

**Key features:**

- Training certificate listing.
- Certificate preview.
- Employee-related certificate information.
- Training-related certificate information.
- Certificate presentation.

**Purpose:** Provide a structured way to view and manage training certificates.

### 4.9 Workload Management Module

The Workload Management module helps visualize employee workload and allocation.

**Key features:**

- Workload dashboard.
- Employee allocation.
- Allocation form.
- Workload charts.
- Workload distribution visualization.

**Purpose:** Help manufacturing managers understand workforce allocation and workload distribution.

### 4.10 Yamazumi Module

Yamazumi is a workload visualization concept used in Lean Manufacturing.

It helps visualize work content and compare workloads across operators or operations.

**Key features:**

- Yamazumi dashboard.
- Yamazumi board.
- Workload visualization.
- Operation-wise workload representation.

**Purpose:** Support workload balancing and identify opportunities to improve operational efficiency.

---

## 🏗️ 5. Application Architecture

YaMaSkill follows a modular React application architecture.

### Architecture Overview

```text
                 YaMaSkill Application
                          |
                 React Application
                          |
                 AppRouter / Routes
                          |
             Authentication & Layouts
                          |
                  Application Pages
                          |
                 Reusable Components
                          |
                  Context API Store
                          |
               Hooks / Constants / Data
                          |
                   CSS / UI Styling
```

### Architecture Responsibilities

| Folder | Responsibility |
|---|---|
| AppRouter | Application route configuration |
| auth | Protected route handling |
| components | Reusable UI components |
| constants | Application constants |
| context | Centralized application state |
| data | Initial application data |
| hooks | Reusable custom hooks |
| layouts | Common application layouts |
| pages | Main application screens |
| styles | Global styles |
| utils | Utility functions |

---

## 📁 6. Complete Project Folder Structure

```text
G-M/
└── ys/
    ├── node_modules/
    ├── src/
    │   ├── AppRouter/
    │   │   └── AppRouter.jsx
    │   │
    │   ├── assets/
    │   │
    │   ├── auth/
    │   │   └── Protected.jsx
    │   │
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── Card.css
    │   │   │   ├── Card.jsx
    │   │   │   ├── ConfirmDialog.css
    │   │   │   ├── ConfirmDialog.jsx
    │   │   │   ├── EmptyState.css
    │   │   │   ├── EmptyState.jsx
    │   │   │   ├── Footer.css
    │   │   │   ├── Footer.jsx
    │   │   │   ├── FormField.css
    │   │   │   ├── FormField.jsx
    │   │   │   ├── Navbar.css
    │   │   │   ├── Navbar.jsx
    │   │   │   ├── Pagination.css
    │   │   │   ├── Pagination.jsx
    │   │   │   ├── SearchBar.css
    │   │   │   └── SearchBar.jsx
    │   │   │
    │   │   ├── department/
    │   │   │   ├── Department.css
    │   │   │   ├── Department.jsx
    │   │   │   ├── DepartmentForm.css
    │   │   │   ├── DepartmentForm.jsx
    │   │   │   ├── DepartmentTable.css
    │   │   │   └── DepartmentTable.jsx
    │   │   │
    │   │   ├── employee/
    │   │   │   ├── EmployeeCard.css
    │   │   │   ├── EmployeeCard.jsx
    │   │   │   ├── EmployeeDetails.css
    │   │   │   ├── EmployeeDetails.jsx
    │   │   │   ├── EmployeeForm.css
    │   │   │   ├── EmployeeForm.jsx
    │   │   │   ├── EmployeeTable.css
    │   │   │   └── EmployeeTable.jsx
    │   │   │
    │   │   ├── operation/
    │   │   │   ├── OperationCard.css
    │   │   │   ├── OperationCard.jsx
    │   │   │   ├── OperationForm.css
    │   │   │   ├── OperationForm.jsx
    │   │   │   ├── OperationTable.css
    │   │   │   └── OperationTable.jsx
    │   │   │
    │   │   ├── skills/
    │   │   │   ├── SkillDistribution.css
    │   │   │   ├── SkillDistribution.jsx
    │   │   │   ├── SkillForm.css
    │   │   │   ├── SkillForm.jsx
    │   │   │   ├── SkillLevel.css
    │   │   │   ├── SkillLevel.jsx
    │   │   │   ├── SkillTable.css
    │   │   │   └── SkillTable.jsx
    │   │   │
    │   │   ├── training/
    │   │   │   ├── TrainingCard.css
    │   │   │   ├── TrainingCard.jsx
    │   │   │   ├── TrainingForm.css
    │   │   │   ├── TrainingForm.jsx
    │   │   │   ├── TrainingTable.css
    │   │   │   └── TrainingTable.jsx
    │   │   │
    │   │   ├── workload/
    │   │   │   ├── AllocationForm.css
    │   │   │   ├── AllocationForm.jsx
    │   │   │   ├── Workload.css
    │   │   │   ├── Workload.jsx
    │   │   │   ├── WorkloadChart.css
    │   │   │   └── WorkloadChart.jsx
    │   │   │
    │   │   └── yamazumi/
    │   │       ├── YamazumiCardboard.css
    │   │       └── YamazumiCardboard.jsx
    │   │
    │   ├── constants/
    │   │   ├── departments.js
    │   │   └── iluo.js
    │   │
    │   ├── context/
    │   │   └── Mystore.jsx
    │   │
    │   ├── data/
    │   │   ├── assessments.js
    │   │   ├── employees.js
    │   │   └── yamazumi.js
    │   │
    │   ├── hooks/
    │   │   ├── useAuth.js
    │   │   └── useMyStore.js
    │   │
    │   ├── layouts/
    │   │   ├── AuthLayout.jsx
    │   │   └── Main.jsx
    │   │
    │   ├── pages/
    │   │   ├── dashboard/
    │   │   │   ├── Dashboard.css
    │   │   │   └── Dashboard.jsx
    │   │   │
    │   │   ├── departments/
    │   │   │   ├── DepartmentCreate.css
    │   │   │   ├── DepartmentCreate.jsx
    │   │   │   ├── DepartmentEdit.css
    │   │   │   ├── DepartmentEdit.jsx
    │   │   │   ├── Departments.css
    │   │   │   └── Departments.jsx
    │   │   │
    │   │   ├── employees/
    │   │   │   ├── EmployeeCreate.css
    │   │   │   ├── EmployeeCreate.jsx
    │   │   │   ├── EmployeeEdit.css
    │   │   │   ├── EmployeeEdit.jsx
    │   │   │   ├── Employees.css
    │   │   │   ├── Employees.jsx
    │   │   │   ├── EmployeeView.css
    │   │   │   └── EmployeeView.jsx
    │   │   │
    │   │   ├── operations/
    │   │   │   ├── OperationCreate.css
    │   │   │   ├── OperationCreate.jsx
    │   │   │   ├── OperationEdit.css
    │   │   │   ├── OperationEdit.jsx
    │   │   │   ├── Operations.css
    │   │   │   └── Operations.jsx
    │   │   │
    │   │   ├── pages-auth/
    │   │   │   ├── Login.css
    │   │   │   ├── Login.jsx
    │   │   │   ├── Signup.css
    │   │   │   └── Signup.jsx
    │   │   │
    │   │   ├── public/
    │   │   │   ├── PublicDashboard.css
    │   │   │   └── PublicDashboard.jsx
    │   │   │
    │   │   ├── skills-matrix/
    │   │   │   ├── Matrixboard.css
    │   │   │   ├── Matrixboard.jsx
    │   │   │   ├── SkillAssessment.css
    │   │   │   ├── SkillAssessment.jsx
    │   │   │   ├── SkillDetails.css
    │   │   │   ├── SkillDetails.jsx
    │   │   │   ├── SkillsMatrix.css
    │   │   │   └── SkillsMatrix.jsx
    │   │   │
    │   │   ├── training/
    │   │   │   ├── Training.css
    │   │   │   ├── Training.jsx
    │   │   │   ├── TrainingCreate.css
    │   │   │   ├── TrainingCreate.jsx
    │   │   │   ├── TrainingDetails.css
    │   │   │   ├── TrainingDetails.jsx
    │   │   │   ├── TrainingFormPage.jsx
    │   │   │   └── certificates/
    │   │   │       ├── TrainingCertificates.jsx
    │   │   │       └── CertificatePreview.jsx
    │   │   │
    │   │   ├── yamazumi/
    │   │   │   ├── Allocation.css
    │   │   │   ├── Allocation.jsx
    │   │   │   ├── Yamaziniboard.css
    │   │   │   ├── Yamaziniboard.jsx
    │   │   │   ├── Yamazumi.css
    │   │   │   └── Yamazumi.jsx
    │   │   │
    │   │   ├── NotFound.css
    │   │   └── NotFound.jsx
    │   │
    │   ├── styles/
    │   │   └── global.css
    │   │
    │   ├── utils/
    │   │
    │   ├── App.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    │
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    └── README.md
```

*Folder tree is based on the project structure shared during development. Root configuration files and certificate files should be checked against the actual repository before treating this as a verified disk inventory.*

---

## ⚛️ 7. React Concepts Used

YaMaSkill is developed using component-based React architecture.

### 7.1 Functional Components

The application uses reusable functional components to organize UI elements and business screens.

Examples:
- EmployeeCard
- DepartmentTable
- OperationForm
- SkillTable
- TrainingCard
- WorkloadChart

### 7.2 JSX

JSX is used to describe UI structures inside JavaScript.

Example:

```jsx
function Welcome() {
  return <h1>Welcome to YaMaSkill</h1>;
}

export default Welcome;
```

### 7.3 useState

Used to maintain component-level state.

Example:

```jsx
const [employees, setEmployees] = useState([]);
```

### 7.4 useEffect

Used for side effects such as synchronizing state or responding to changes.

Example:

```jsx
useEffect(() => {
  console.log("Employee data updated");
}, [employees]);
```

### 7.5 Context API

Used to share application state and functions between components without passing props through every intermediate component.

### 7.6 Custom Hooks

Custom hooks help reuse application logic.

Examples from the project:
- useAuth
- useMyStore

### 7.7 React Router

Used to manage application navigation.

Important concepts:
- Route
- Routes
- Navigate
- useNavigate
- useParams
- Protected routes
- Layout routes

### 7.8 Array Methods

Common JavaScript array methods used in application development:

| Method | Purpose |
|---|---|
| map() | Render lists |
| filter() | Filter records |
| find() | Find a specific record |
| some() | Check whether a condition exists |
| reduce() | Calculate aggregated values |

### 7.9 Event Handling

React event handlers are used for:
- Form submission
- Button clicks
- Input changes
- Editing records
- Deleting records
- Navigation

### 7.10 Conditional Rendering

Used to display different UI elements based on application state and data.

---

## 🎨 8. UI Design System

YaMaSkill follows a premium enterprise manufacturing ERP visual identity.

### Primary Color Palette

| Color Name | Hex Code | Usage |
|---|---|---|
| Primary Red | `#D71920` | Primary buttons and highlights |
| Dark Red | `#A90F15` | Hover and accent states |
| Black | `#111111` | Main dark elements |
| Dark Background | `#191919` | Dark UI surfaces |
| Card Background | `#292929` | Dark cards |
| Main Text | `#202020` | Primary text |
| Muted Text | `#777777` | Secondary text |
| White | `#FFFFFF` | Text and card backgrounds |
| Light Background | `#F5F5F5` | Page background |
| Border | `#E5E5E5` | Separators and borders |

### Design Principles

- Premium enterprise appearance.
- Consistent spacing and alignment.
- Reusable UI components.
- Clear visual hierarchy.
- Responsive page layouts.
- Readable tables and forms.
- Consistent buttons and cards.
- Manufacturing-focused dashboard design.

---

## 🔐 9. Authentication & Navigation

The application contains authentication-related pages and protected route handling.

### Authentication Pages

- Login
- Signup

### Protected Navigation

The `Protected.jsx` component is intended to manage access to protected application routes.

### Layout Components

- AuthLayout
- Main

These layouts help maintain a consistent structure across application pages.

*Authentication security and production readiness depend on the actual implementation and should be reviewed before deployment.*

---

## 📊 10. Data & State Management

The application uses a centralized Context API approach.

### Context

`src/context/Mystore.jsx`

Responsible for sharing application state and actions across components.

### Custom Hooks

`src/hooks/`

- `useAuth.js`
- `useMyStore.js`

### Constants

`src/constants/`

- `departments.js`
- `iluo.js`

### Data

`src/data/`

- `assessments.js`
- `employees.js`
- `yamazumi.js`

This separation helps keep application data, constants, hooks, and UI components organized.

---

## 📱 11. Responsive Design

The application UI should support different screen sizes:

- Desktop computers.
- Office laptops.
- Tablets.
- Mobile devices.
- Large displays.

Responsive design helps employees and managers access the application across different devices.

---

## ⚙️ 12. Installation & Setup

### Prerequisites

Install the following:

- Node.js
- npm
- Git
- Visual Studio Code

### Step 1: Clone Repository

```bash
git clone https://github.com/ske5hav/YaMaSkill.git
```

### Step 2: Open Project Folder

```bash
cd YaMaSkill
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start Development Server

```bash
npm run dev
```

### Step 5: Open in Browser

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

### Step 6: Build Production Files

```bash
npm run build
```

### Step 7: Preview Production Build

```bash
npm run preview
```

---

## 🌿 13. Git & GitHub Workflow

The project uses Git for version control and GitHub for repository hosting.

### Initialize Repository

```bash
git init
```

### Check Changes

```bash
git status
```

### Stage Files

```bash
git add .
```

### Commit Changes

```bash
git commit -m "feat: initial YaMaSkill project"
```

### Connect GitHub Repository

```bash
git remote add origin https://github.com/ske5hav/YaMaSkill.git
```

### Push Project

```bash
git branch -M main
git push -u origin main
```

### Push Future Changes

```bash
git add .
git commit -m "docs: update project documentation"
git push origin main
```

---

## 🚀 14. Future Enhancements

Potential future development areas:

- Backend API integration.
- Database integration.
- Role-based access control.
- Advanced employee skill analytics.
- Automated skill-gap reports.
- Training effectiveness tracking.
- Advanced workload balancing.
- Exportable reports.
- PDF certificate generation.
- Audit logs.
- Multi-company support.
- Advanced production analytics.
- Mobile-friendly improvements.

These are proposed enhancements and are not all confirmed as currently implemented.

---

## 🧪 15. Testing & Quality Goals

Recommended quality checks:

- Validate all forms.
- Test CRUD operations.
- Test route navigation.
- Test protected routes.
- Check responsive layouts.
- Validate data updates.
- Test search and pagination.
- Check browser console errors.
- Verify build output.

---

## 👨‍💻 16. Developer Information

**Developer:** Keshav Kumar

**Project:** YaMaSkill – Manufacturing Skills Management ERP

**GitHub:** [@ske5hav](https://github.com/ske5hav)

**GitHub Profile:** https://github.com/ske5hav

---

## 📌 17. Project Status

**Current Status:** Under Development 🚀

YaMaSkill is an evolving manufacturing workforce and skills management platform. The project is being developed module by module with a focus on reusable React components, structured application architecture, and a premium enterprise UI.

---

## ⭐ 18. Conclusion

YaMaSkill aims to bring employee management, manufacturing skills assessment, training management, and workload visualization together in one centralized ERP application.

The goal is to help manufacturing organizations gain better visibility into workforce capabilities, improve skill development, and support more effective workforce planning.

**Built with React.js, JavaScript, and CSS.**

⭐ Thank you for exploring YaMaSkill!
