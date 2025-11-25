import { Component, OnInit } from '@angular/core';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  title = 'Welcome to the Employee Management System 👋';
  subtitle = 'Manage employees efficiently with Angular CRUD operations.';
  today!: string;
  totalEmployees = 0;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    const date = new Date();
    this.today = date.toDateString();

    // 🔸 Count total employees
    this.totalEmployees = this.employeeService.getAll().length;
  }

  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return '🌞 Good Morning!';
    else if (hour < 18) return '☀️ Good Afternoon!';
    else return '🌙 Good Evening!';
  }
}