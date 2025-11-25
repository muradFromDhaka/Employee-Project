import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss'],
})
export class EmployeeFormComponent implements OnInit {
  employeeForm!: FormGroup;
  id: number | null = null;

  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    const emp = this.id ? this.service.getById(this.id) : null;

    this.employeeForm = this.fb.group({
      name: [emp?.name || '', Validators.required],
      email: [emp?.email || '', [Validators.required, Validators.email]],
      position: [emp?.position || '', Validators.required],
      salary: [emp?.salary || 0, Validators.required],
      joiningDate: [
        emp ? this.formatDate(emp.joiningDate) : '',
        Validators.required,
      ],
      DateOfBirth: [
        emp ? this.formatDate(emp.DateOfBirth) : '',
        Validators.required,
      ],
    });
  }

  formatDate(date: any): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().substring(0, 10);
  }

  save() {
    if (this.employeeForm.valid) {
      const employeeData = this.employeeForm.value;

      if (this.id) {
        // Update employee
        this.service.update(this.id, employeeData);
      } else {
        // Add employee
        this.service.add(employeeData);
      }

      this.router.navigate(['/employees/list']);
    } else {
      this.employeeForm.markAllAsTouched();
    }
  }
}
