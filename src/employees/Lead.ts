import { Designation } from "../types/types";
import {
  isValidDateFormat,
  validateRequiredFields,
} from "../validations/validations";
import EmployeeOperations from "./EmployeeOperations";

class Lead extends EmployeeOperations {
  constructor(name: string, id: number, dob: string, reportsTo: number) {
    validateRequiredFields(name, id, dob);
    if (!isValidDateFormat(dob)) {
      throw new Error(`Invalid date format: ${dob}. Expected mm/dd/yyyy`);
    }
    if (!reportsTo) {
      throw new Error(`Lead must be report to the Manager.`);
    }
    super(name, id, dob, Designation.LEAD, reportsTo, []);
  }
}

export default Lead;
