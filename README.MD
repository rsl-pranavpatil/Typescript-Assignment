# Organization Management System

A TypeScript-based Organization Management System that demonstrates Object-Oriented Programming (OOP) principles through an employee hierarchy management application. The system allows you to manage employees at different organizational levels (CEO, Director, Manager, Lead, Engineer) with validation and hierarchical constraints.

## Table of Contents

- [Project Setup and Installation](#project-setup-and-installation)
- [Execution Commands](#execution-commands)
- [Project Structure](#project-structure)
- [Design Approach and Assumptions](#design-approach-and-assumptions)

## Project Setup and Installation

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** (v7 or higher)
- **TypeScript** knowledge (optional but helpful)

### Installation Steps

1. **Clone or navigate to the project directory:**
   ```bash
   cd /path/to/Assignment
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

   This will install:
   - `typescript`: TypeScript compiler
   - `ts-node`: Direct TypeScript execution for Node.js
   - `@types/node`: Type definitions for Node.js

3. **Verify installation:**
   ```bash
   npm --version
   node --version
   ```

## Execution Commands

### Development Mode (Recommended for Development)
Run the application directly with TypeScript without compilation:
```bash
npm run dev
```
This uses `ts-node` to execute `src/index.ts` directly.

### Build
Compile TypeScript to JavaScript:
```bash
npm run build
```
This generates a `dist/` directory with compiled JavaScript files using the configuration in `tsconfig.json`.

### Production Mode
Run the compiled JavaScript:
```bash
npm start
```
This executes the compiled `dist/index.js` file. Make sure to run `npm run build` before this command.

## Project Structure

```
.
├── package.json                 # Project metadata and dependencies
├── tsconfig.json               # TypeScript compiler configuration
├── src/
│   ├── index.ts                # Main entry point and application logic
│   ├── employees/              # Employee class hierarchy
│   │   ├── Ceo.ts             # CEO employee class
│   │   ├── Director.ts        # Director employee class
│   │   ├── Manager.ts         # Manager employee class
│   │   ├── Lead.ts            # Lead employee class
│   │   ├── Engineer.ts        # Engineer employee class
│   │   └── EmployeeOperations.ts  # Base employee class with common operations
│   ├── Organization/           # Organization management
│   │   └── Organization.ts    # Organization class managing all employees
│   ├── types/                  # TypeScript type definitions
│   │   └── types.ts           # Employee interface and Designation enum
│   └── validations/            # Input validation utilities
│       └── validations.ts     # Validation helper functions
└── dist/                       # Compiled JavaScript (generated after npm run build)
```

### Directory Descriptions

- **src/employees/**: Contains class definitions for different employee types following OOP inheritance principles. Each employee class extends the base `EmployeeOperations` class.
  
- **src/Organization/**: Contains the `Organization` class that manages the collection of employees and enforces business rules like reporting hierarchy validation and unique CEO constraint.
  
- **src/types/**: Defines the `Employee` interface (contract for all employee data) and the `Designation` enum (CEO, Director, Manager, Lead, Engineer).
  
- **src/validations/**: Utility functions for validating employee data, such as date format validation and required field checks.

## Design Approach and Assumptions

### OOP Design Principles

1. **Inheritance Hierarchy**
   - A base `EmployeeOperations` class contains common functionality shared by all employee types
   - Specific employee classes (CEO, Director, Manager, Lead, Engineer) inherit from `EmployeeOperations`
   - This promotes code reuse and maintains the DRY (Don't Repeat Yourself) principle

2. **Encapsulation**
   - The `Organization` class uses a private `Map` to store employees
   - Data access is controlled through public methods (`addEmployee`, `getEmployee`, `getAllEmployees`, `deleteEmployee`, `updateEmployee`)
   - This protects the internal state from unauthorized modifications

3. **Abstraction**
   - The `Employee` interface provides a contract that all employee classes must implement
   - Business logic (validation, hierarchy management) is abstracted away in the `Organization` class

### Key Constraints and Assumptions

1. **Unique Employee IDs**: Each employee must have a unique ID within the organization. Attempts to add an employee with a duplicate ID will throw an error.

2. **Single CEO Constraint**: The organization can have only one CEO at a time. Attempting to add a second CEO will throw an error.

3. **Reporting Hierarchy**
   - Only the CEO can have `reportsTo` as `null` (no manager)
   - All other employees must report to someone else in the organization
   - The reporting chain must be valid (managers must exist in the organization)

4. **Deletion Constraints**
   - An employee can only be deleted if they have no reportees
   - This prevents organizational orphaning and maintains hierarchy integrity

5. **Date Format**
   - Employee dates of birth must be in the format: `MM/DD/YYYY` (e.g., "12/02/2002")
   - Date validation is enforced during employee creation

6. **Employee Designation Levels**
   - The organization follows a strict hierarchy: CEO > Director > Manager > Lead > Engineer
   - Each level has specific reporting rules and responsibilities

### Design Patterns Used

- **Factory Pattern**: Employee classes are instantiated with specific configurations based on their designation
- **Singleton Pattern**: Organization maintains a single CEO instance
- **Repository Pattern**: The `Organization` class acts as a repository managing employee persistence

### Error Handling

The system uses TypeScript's exception handling to manage errors gracefully:
- Duplicate ID validation
- CEO uniqueness enforcement
- Reporting hierarchy validation
- Null/empty field validation
- Employee existence checks before deletion or updates

### Type Safety

TypeScript provides compile-time type checking for:
- Employee properties and methods
- Return types for all functions
- Interface compliance for employee data structures
- Enum values for designations

This ensures bugs are caught early and the code is more maintainable and self-documenting.
