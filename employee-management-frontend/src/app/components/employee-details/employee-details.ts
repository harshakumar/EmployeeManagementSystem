
import {
  Component,
  OnInit,
  inject,
  signal
} from '@angular/core';

import {
  ActivatedRoute,
  RouterLink
} from '@angular/router';

import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee';
import { getApiError } from '../../shared/api-error';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.css'
})
export class EmployeeDetails implements OnInit {

  private readonly employeeService =
    inject(EmployeeService);

  private readonly route = inject(ActivatedRoute);

  employee = signal<Employee | null>(null);

  loading = signal(true);
  error = signal('');

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    if (!Number.isSafeInteger(id) || id <= 0) {

      this.error.set('Invalid employee ID.');

      this.loading.set(false);

      return;
    }

    this.employeeService.getEmployeeById(id).subscribe({

      next: employee => {

        this.employee.set(employee);
        this.loading.set(false);

      },

      error: error => {

        this.error.set(getApiError(error));
        this.loading.set(false);

      }

    });
  }
}
