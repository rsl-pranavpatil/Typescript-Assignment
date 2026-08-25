import EmployeeOperations from "../employees/EmployeeOperations";
import { Designation, Employee } from "../types/types";

export class Organization {
  private employees: Map<number, EmployeeOperations> = new Map();
  private ceoId: number | null = null;

  //Add employee
  addEmployee = (employee: EmployeeOperations): void => {
    if (this.employees.has(employee.id)) {
      throw new Error(`Employee with id ${employee.id} is already registered`);
    }

    if (employee.designation === Designation.CEO) {
      if (this.ceoId !== null) {
        throw new Error(`Organization can have only one CEO.`);
      }
      this.ceoId = employee.id;
    }
    this.validateReportingHierarchy(employee);
    this.employees.set(employee.id, employee);
    console.log(
      `\n Correctly Added: ${employee.designation} added successfully with the id ${employee.id}`,
    );
  };

  //Get all employee
  getAllEmployees = (): Employee[] => {
    let allEmployees: Employee[] = [];
    this.employees.forEach((employee) => {
      allEmployees.push(employee);
    });
    return allEmployees;
  };

  //Get employee by id
  getEmployee = (id: number): Employee => {
    const employee = this.employees.get(id);

    if (!employee) {
      throw new Error(`Employee with id ${id} not exist.`);
    }
    return employee;
  };

  //delete employee
  deleteEmployee = (id: number): void => {
    const employee = this.employees.get(id);
    if (!employee) {
      throw new Error(`Invalid employee id ${id}`);
    }

    if (employee.reportees.length > 0) {
      throw new Error(
        `Cannot delete employee with ID ${id}. They have ${employee.reportees.length} reportee(s). ` +
          `Please reassign or delete reportees first`,
      );
    }

    if (employee.reportsTo) {
      const manager = this.employees.get(employee.reportsTo);
      if (manager) {
        manager.removeReportee(id);
      }
    }

    if (employee?.designation === Designation.CEO) {
      this.ceoId = null;
    }

    this.employees.delete(id);
  };

  //update the existing employee
  updateEmployee(
    id: number,
    updates: Partial<Omit<Employee, "id" | "designation">>,
  ): void {
    const employee = this.employees.get(id);
    if (!employee) {
      throw new Error(`Employee with ID ${id} not found`);
    }

    employee.updateDetails(updates);
  }

  //validate the reporting hierarchy
  validateReportingHierarchy = (employee: Employee): void => {
    const { designation, reportsTo } = employee;

    if (designation === Designation.CEO) {
      if (reportsTo !== null) {
        throw new Error("CEO cannot to report to anyone.");
      }
      return;
    }

    if (reportsTo === null) {
      throw new Error(`${Designation} must report to someone.`);
    }

    if (!this.employees.has(reportsTo)) {
      throw new Error(`Invalid reporting id ${reportsTo}`);
    }

    const reportingTo = this.employees.get(reportsTo);
    if (!reportingTo) {
      throw new Error("Reporting manager not found");
    }
    this.validateHierarchyRules(designation, reportingTo.designation);
    reportingTo.addReportee(employee.id);
  };

  private validateHierarchyRules(
    currentDesignation: Designation,
    reportsToDesignation: Designation,
  ): void {
    const validHierarchy: Record<Designation, Designation> = {
      [Designation.ENGINEER]: Designation.LEAD,
      [Designation.LEAD]: Designation.MANAGER,
      [Designation.MANAGER]: Designation.DIRECTOR,
      [Designation.DIRECTOR]: Designation.CEO,
      [Designation.CEO]: Designation.CEO,
    };

    if (validHierarchy[currentDesignation] !== reportsToDesignation) {
      throw new Error(
        `Invalid reporting relationship: ${currentDesignation} cannot report to ${reportsToDesignation}. ` +
          `${currentDesignation} must report to ${validHierarchy[currentDesignation]}`,
      );
    }
  }
}
