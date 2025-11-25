import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from 'src/app/models/model';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss'],
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];

  constructor(private service: EmployeeService, private router: Router) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employees = this.service.getAll();
  }

  edit(id: number) {
    this.router.navigate(['/employees/edit', id]);
  }

  view(id: number) {
    this.router.navigate(['/employees/details', id]);
  }

  delete(id: number) {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.service.delete(id);
      this.loadEmployees();
    }
  }
}
