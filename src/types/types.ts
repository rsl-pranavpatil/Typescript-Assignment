// Enum for employee designations
export enum Designation {
  ENGINEER = "Engineer",
  LEAD = "Lead",
  MANAGER = "Manager",
  DIRECTOR = "Director",
  CEO = "CEO",
}

export interface Employee {
  name: string;
  id: number;
  dob: string;
  designation: Designation;
  reportsTo: number | null;
  reportees: number[];
}
