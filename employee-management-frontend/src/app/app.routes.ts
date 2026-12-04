
import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'employees',
    pathMatch: 'full'
  },

  {
    path: 'employees',
    loadComponent: () =>
      import(
        './components/employee-list/employee-list'
      ).then(m => m.EmployeeList),
    title: 'Employees | EMS'
  },

  {
    path: 'employees/new',
    loadComponent: () =>
      import(
        './components/employee-form/employee-form'
      ).then(m => m.EmployeeForm),
    title: 'Add Employee | EMS'
  },

  {
    path: 'employees/:id/edit',
    loadComponent: () =>
      import(
        './components/employee-form/employee-form'
      ).then(m => m.EmployeeForm),
    title: 'Edit Employee | EMS'
  },

  {
    path: 'employees/:id',
    loadComponent: () =>
      import(
        './components/employee-details/employee-details'
      ).then(m => m.EmployeeDetails),
    title: 'Employee Details | EMS'
  },

  {
    path: '**',
    redirectTo: 'employees'
  }

];
