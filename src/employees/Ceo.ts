import { Designation } from "../types/types";
import {
  isValidDateFormat,
  validateRequiredFields,
} from "../validations/validations";
import EmployeeOperations from "./EmployeeOperations";

class CEO extends EmployeeOperations {
  constructor(name: string, id: number, dob: string) {
    validateRequiredFields(name, id, dob);
    if (!isValidDateFormat(dob)) {
      throw new Error(`Invalid date format: ${dob}. Expected mm/dd/yyyy`);
    }
    super(name, id, dob, Designation.CEO, null, []);
  }
}

export default CEO;
