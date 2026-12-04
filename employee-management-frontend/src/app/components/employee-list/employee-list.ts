
import {
  Component,
  OnInit,
  computed,
  inject,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee';
import { getApiError } from '../../shared/api-error';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  private readonly employeeService = inject(EmployeeService);

  employees = signal<Employee[]>([]);
  searchTerm = signal('');
  loading = signal(false);
  deleting = signal<number | null>(null);

  error = signal('');
  success = signal('');

  totalEmployees = computed(
    () => this.employees().length
  );

  totalDepartments = computed(
    () => new Set(
      this.employees().map(
        employee => employee.department
      )
    ).size
  );

  totalJobTitles = computed(
    () => new Set(
      this.employees().map(
        employee => employee.jobTitle
      )
    ).size
  );

  filteredEmployees = computed(() => {

    const term = this.searchTerm().trim().toLowerCase();

    if (!term) {
      return this.employees();
    }

    return this.employees().filter(employee =>
      [
        employee.firstName,
        employee.lastName,
        `${employee.firstName} ${employee.lastName}`,
        employee.email,
        employee.department,
        employee.jobTitle,
        employee.phone
      ].some(value =>
        value.toLowerCase().includes(term)
      )
    );
  });

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {

    this.loading.set(true);
    this.error.set('');

    this.employeeService.getAllEmployees().subscribe({

      next: employees => {
        this.employees.set(employees);
        this.loading.set(false);
      },

      error: error => {
        this.error.set(getApiError(error));
        this.loading.set(false);
      }

    });
  }

  deleteEmployee(employee: Employee): void {

    if (this.deleting() !== null) {
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete ` +
      `${employee.firstName} ${employee.lastName}?`
    );

    if (!confirmed) {
      return;
    }

    this.error.set('');
    this.success.set('');
    this.deleting.set(employee.id);

    this.employeeService.deleteEmployee(
      employee.id
    ).subscribe({

      next: () => {

        this.employees.update(employees =>
          employees.filter(
            item => item.id !== employee.id
          )
        );

        this.success.set(
          'Employee deleted successfully.'
        );

        this.deleting.set(null);
      },

      error: error => {
        this.error.set(getApiError(error));
        this.deleting.set(null);
      }

    });
  }
}
