import { Designation } from "../types/types";
import {
  isValidDateFormat,
  validateRequiredFields,
} from "../validations/validations";
import EmployeeOperations from "./EmployeeOperations";

class Director extends EmployeeOperations {
  constructor(name: string, id: number, dob: string, reportsTo: number) {
    validateRequiredFields(name, id, dob);
    if (!isValidDateFormat(dob)) {
      throw new Error(`Invalid date format: ${dob}. Expected mm/dd/yyyy`);
    }
    if (!reportsTo) {
      throw new Error(`Director must be report to the CEO.`);
    }
    super(name, id, dob, Designation.DIRECTOR, reportsTo, []);
  }
}

export default Director;
