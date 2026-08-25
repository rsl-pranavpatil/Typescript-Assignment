import { Designation } from "../types/types";
import {
  isValidDateFormat,
  validateRequiredFields,
} from "../validations/validations";
import EmployeeOperations from "./EmployeeOperations";

class Manager extends EmployeeOperations {
  constructor(name: string, id: number, dob: string, reportsTo: number) {
    validateRequiredFields(name, id, dob);
    if (!isValidDateFormat(dob)) {
      throw new Error(`Invalid date format: ${dob}. Expected mm/dd/yyyy`);
    }
    if (!reportsTo) {
      throw new Error(`Manager must be report to the Director.`);
    }
    super(name, id, dob, Designation.MANAGER, reportsTo, []);
  }
}

export default Manager;
