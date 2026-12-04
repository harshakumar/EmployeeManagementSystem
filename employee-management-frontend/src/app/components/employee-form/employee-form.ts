
import {
  Component,
  OnInit,
  inject,
  signal
} from '@angular/core';

import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';

import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import { Observable } from 'rxjs';

import {
  Employee,
  EmployeeRequest
} from '../../models/employee';

import { EmployeeService } from '../../services/employee';
import { getApiError } from '../../shared/api-error';

function notBlank(
  control: AbstractControl
): ValidationErrors | null {

  const value = control.value;

  return typeof value === 'string' && value.trim()
    ? null
    : { required: true };
}

function today(): string {

  const date = new Date();

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, '0');

  const day = String(
    date.getDate()
  ).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function notFutureDate(
  control: AbstractControl
): ValidationErrors | null {

  return control.value && control.value > today()
    ? { futureDate: true }
    : null;
}

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm implements OnInit {

  private readonly fb = inject(FormBuilder);

  private readonly employeeService =
    inject(EmployeeService);

  private readonly route = inject(ActivatedRoute);

  private readonly router = inject(Router);

  employeeId: number | null = null;

  isEditMode = signal(false);
  loading = signal(false);
  saving = signal(false);
  loadFailed = signal(false);
  error = signal('');

  maxDate = today();

  readonly employeeForm = this.fb.nonNullable.group({

    firstName: [
      '',
      [notBlank, Validators.maxLength(50)]
    ],

    lastName: [
      '',
      [notBlank, Validators.maxLength(50)]
    ],

    email: [
      '',
      [
        notBlank,
        Validators.email,
        Validators.maxLength(100)
      ]
    ],

    phone: [
      '',
      [notBlank, Validators.maxLength(20)]
    ],

    department: [
      '',
      [notBlank, Validators.maxLength(100)]
    ],

    jobTitle: [
      '',
      [notBlank, Validators.maxLength(100)]
    ],

    joiningDate: [
      '',
      [Validators.required, notFutureDate]
    ]

  });

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id !== null) {

      this.isEditMode.set(true);

      this.employeeId = Number(id);

      if (
        !Number.isSafeInteger(this.employeeId) ||
        this.employeeId <= 0
      ) {
        this.error.set('Invalid employee ID.');
        this.loadFailed.set(true);
        return;
      }

      this.loadEmployee(this.employeeId);
    }
  }

  loadEmployee(id: number): void {

    this.loading.set(true);

    this.employeeService.getEmployeeById(id).subscribe({

      next: employee => {

        this.employeeForm.patchValue({
          firstName: employee.firstName,
          lastName: employee.lastName,
          email: employee.email,
          phone: employee.phone,
          department: employee.department,
          jobTitle: employee.jobTitle,
          joiningDate: employee.joiningDate
        });

        this.loading.set(false);
      },

      error: error => {
        this.error.set(getApiError(error));
        this.loadFailed.set(true);
        this.loading.set(false);
      }

    });
  }

  isInvalid(
    field: keyof typeof this.employeeForm.controls
  ): boolean {

    const control = this.employeeForm.controls[field];

    return control.invalid &&
      (control.touched || control.dirty);
  }

  onSubmit(): void {

    if (
      this.loading() ||
      this.saving() ||
      this.loadFailed()
    ) {
      return;
    }

    if (this.employeeForm.invalid) {

      this.employeeForm.markAllAsTouched();

      return;
    }

    this.saving.set(true);
    this.error.set('');

    const value = this.employeeForm.getRawValue();

    const employee: EmployeeRequest = {
      firstName: value.firstName.trim(),
      lastName: value.lastName.trim(),
      email: value.email.trim(),
      phone: value.phone.trim(),
      department: value.department.trim(),
      jobTitle: value.jobTitle.trim(),
      joiningDate: value.joiningDate
    };

    let request$: Observable<Employee>;

    if (
      this.isEditMode() &&
      this.employeeId !== null
    ) {

      request$ = this.employeeService.updateEmployee(
        this.employeeId,
        employee
      );

    } else {

      request$ = this.employeeService.createEmployee(
        employee
      );
    }

    request$.subscribe({

      next: () => {
        this.saving.set(false);
        this.router.navigate(['/employees']);
      },

      error: error => {
        this.error.set(getApiError(error));
        this.saving.set(false);
      }

    });
  }
}
