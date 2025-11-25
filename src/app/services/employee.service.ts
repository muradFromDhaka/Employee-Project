import { Injectable } from '@angular/core';
import { Employee } from '../models/model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private employeeList: Employee[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      position: 'Developer',
      salary: 50000,
      joiningDate: new Date('2022-01-15'),
      DateOfBirth: new Date('1995-03-20'),
    },

    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      position: 'Designer',
      salary: 45000,
      joiningDate: new Date('2021-08-10'),
      DateOfBirth: new Date('1993-07-05'),
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      position: 'Manager',
      salary: 60000,
      joiningDate: new Date('2020-05-20'),
      DateOfBirth: new Date('1988-11-12'),
    },
  ];

  // Get all employees
  getAll(): Employee[] {
    return this.employeeList;
  }

  // Get single employee by ID
  getById(id: number): Employee | undefined {
    return this.employeeList.find((emp) => emp.id === id);
  }

  // ✅ Add employee (id externally set করা হবে না)
  add(employee: Omit<Employee, 'id'>) {
    const newId =
      this.employeeList.length > 0
        ? Math.max(...this.employeeList.map((e) => e.id)) + 1
        : 1;

    // নতুন employee push করা হচ্ছে
    this.employeeList.push({ ...employee, id: newId });
  }

  // ✅ Update employee
  update(id: number, employee: Omit<Employee, 'id'>) {
    const index = this.employeeList.findIndex((e) => e.id === id);
    if (index !== -1) {
      this.employeeList[index] = { ...employee, id }; // পুরানো id রাখা হচ্ছে
    }
  }

  // Delete employee
  delete(id: number) {
    this.employeeList = this.employeeList.filter((e) => e.id !== id);
  }
}
