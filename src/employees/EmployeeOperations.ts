import { Designation, Employee } from "../types/types";
import { isValidDateFormat } from "../validations/validations";

export default class EmployeeOperations implements Employee {
  name: string;
  id: number;
  dob: string;
  designation: Designation;
  reportsTo: number | null;
  reportees: number[];

  constructor(
    name: string,
    id: number,
    dob: string,
    designation: Designation,
    reportsTo: number | null,
    reportees: number[],
  ) {
    this.name = name;
    this.id = id;
    this.designation = designation;
    this.dob = dob;
    this.reportees = reportees;
    this.reportsTo = reportsTo;
  }

  addReportee(id: number): void {
    if (!this.reportees.includes(id)) {
      this.reportees.push(id);
    }
  }

  removeReportee(id: number): void {
    const index = this.reportees.indexOf(id);
    if (index > -1) {
      this.reportees.splice(index, 1);
    }
  }

  updateDetails(updates: Partial<Omit<Employee, "id" | "designation">>): void {
    if (updates.name !== undefined) {
      this.name = updates.name;
    }
    if (updates.dob !== undefined) {
      if (!isValidDateFormat(updates.dob)) {
        throw new Error(
          `Invalid date format: ${updates.dob}. Expected mm/dd/yyyy`,
        );
      }
      this.dob = updates.dob;
    }
    if (updates.reportsTo !== undefined) {
      this.reportsTo = updates.reportsTo;
    }
    if (updates.reportees !== undefined) {
      this.reportees = updates.reportees;
    }
  }
}
