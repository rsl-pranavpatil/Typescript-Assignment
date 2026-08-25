import CEO from "./employees/Ceo";
import Director from "./employees/Director";
import Engineer from "./employees/Engineer";
import Lead from "./employees/Lead";
import Manager from "./employees/Manager";
import { Organization } from "./Organization/Organization";
import { Employee } from "./types/types";

function printSeparator(title: string): void {
  console.log("\n" + "=".repeat(60));
  console.log(`  ${title}`);
  console.log("=".repeat(60));
}

const main = () => {
  const company = new Organization();

  //Add employee
  printSeparator("1. CREATE - Add Employees");

  //add ceo
  const ceo = new CEO("Mangesh", 1253, "12/02/2002");
  const ceo2 = new CEO("Mangesh", 1223, "12/02/2002");
  company.addEmployee(ceo);

  console.log(`\nAdd second CEO`);

  try {
    company.addEmployee(ceo2);
    console.log(`\nCorrectly Added : `);
  } catch (e) {
    if (e instanceof Error) {
      console.log(`\nCorrectly rejected: ${e.message}`);
    }
  }

  //add director
  const director1 = new Director("Amit", 1001, "01/12/1995", 1253);
  const director2 = new Director("Priya", 1002, "03/25/1997", 1253);

  company.addEmployee(director1);
  company.addEmployee(director2);
  console.log(`\nAdd Employee with duplicate id`);

  try {
    const director3 = new Director("Mohit", 5869, "05/06/1998", 1253);
    company.addEmployee(director3);
  } catch (e) {
    if (e instanceof Error) {
      console.log(`Correctly rejected: ${e.message}`);
    }
  }

  //add manager
  const manager1 = new Manager("Ram", 1245, "05/15/2002", 1001);
  const manager2 = new Manager("Kavya", 1008, "10/11/1997", 1001);
  company.addEmployee(manager1);
  company.addEmployee(manager2);

  //add lead
  const lead1 = new Lead("Rahul", 1003, "06/18/1994", 1245);
  const lead2 = new Lead("Sneha", 1004, "09/30/1996", 1008);
  company.addEmployee(lead1);
  company.addEmployee(lead2);

  //add engineer
  const engineer1 = new Engineer("Vikram", 1005, "11/05/1993", 1003);
  const engineer2 = new Engineer("Neha", 1006, "02/14/1998", 1003);
  const engineer3 = new Engineer("Arjun", 1007, "07/22/1995", 1004);
  company.addEmployee(engineer1);
  company.addEmployee(engineer2);
  company.addEmployee(engineer3);

  // Get operations
  printSeparator("READ");
  console.log("Get All Employees");

  const allEmployees = company.getAllEmployees();

  console.log(
    `|  ID  |  DESIGNATION  |  NAME  |  DOB  |  REPORTING MANAGER  |  WHO REPORTS HIM?  |`,
  );

  allEmployees.forEach((employee: Employee) => {
    console.log(
      `|  ${employee.id}  |  ${employee.designation}  |  ${employee.name}  |  ${employee.dob}  |  ${employee.reportsTo}  |  ${employee.reportees}  |`,
    );
  });

  console.log(`\n Get employee by id`);
  try {
    const getEmployeeById = company.getEmployee(1253);
    console.log(
      `Correctly fetched the employee details:\n |  ${getEmployeeById.id}  |  ${getEmployeeById.designation}  |  ${getEmployeeById.name}  |  ${getEmployeeById.dob}  |  ${getEmployeeById.reportsTo}  |  ${getEmployeeById.reportees}  |`,
    );
  } catch (e) {
    if (e instanceof Error) {
      console.log(`Correctly rejected: ${e.message}`);
    }
  }

  //Update operation
  printSeparator("UPDATE");

  try {
    company.updateEmployee(1005, {
      name: "Robert Garcia Updated",
      dob: "01/26/1992",
    });

    const updatedEmployee = company.getEmployee(1005);
    console.log("Updated Employee Details:");
    console.log(`  Name: ${updatedEmployee.name}`);
    console.log(`  Date of Birth: ${updatedEmployee.dob}`);
  } catch (error) {
    console.log("Error when updating employee.");
  }

  console.log(`\nUpdating the employee with non-existing ID`);
  try {
    company.updateEmployee(2005, {
      name: "Robert Garcia Updated",
      dob: "01/26/1992",
    });
  } catch (error) {
    if (error instanceof Error) {
      console.log(`Correctly rejected: ${error.message}`);
    }
  }
  //delete operation
  printSeparator("DELETE");
  try {
    company.deleteEmployee(1002);
    console.log("Deleted Engineer (1253) with no reportees");

    // Try to delete employee with reportees
    console.log("\nDeleting employee with reportees");
    try {
      company.deleteEmployee(1001);
      console.log("Should have rejected deletion of employee with reportees");
    } catch (error) {
      if (error instanceof Error) {
        console.log(`Correctly rejected: ${error.message}`);
      }
    }

    // Try to delete non-existent employee
    console.log("\nDeleting non-existent employee");
    try {
      company.deleteEmployee(1002);
      console.log("Should have returned error for non-existent employee");
    } catch (error) {
      if (error instanceof Error) {
        console.log(`Correctly rejected: ${error.message}`);
      }
    }
  } catch (error) {
    if (error instanceof Error) {
      console.log(`Error: ${error.message}`);
    }
  }

  printSeparator("Validations");
  console.log(`Invalid Date format`);

  try {
    const directorWithInvalidDate = new Director(
      "Sham",
      1243,
      "22/02/2002",
      1253,
    );
    company.addEmployee(directorWithInvalidDate);
  } catch (e) {
    if (e instanceof Error) {
      console.log(`Correctly rejected: ${e.message}`);
    }
  }

  console.log(`\nMissing Reuired field`);
  try {
    company.addEmployee(new Manager("Sunder", 1258, "", 1001));
  } catch (e) {
    if (e instanceof Error) {
      console.log(`Correctly rejected: ${e.message}`);
    }
  }
};

main();
