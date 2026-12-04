
import { HttpErrorResponse } from '@angular/common/http';

export function getApiError(error: unknown): string {

  if (!(error instanceof HttpErrorResponse)) {
    return 'An unexpected error occurred.';
  }

  switch (error.status) {

    case 0:
      return 'Unable to connect to the server.';

    case 400:
      return 'Invalid employee data. Please check your input.';

    case 401:
      return 'Authentication is required.';

    case 403:
      return 'You do not have permission to perform this action.';

    case 404:
      return 'Employee or requested resource was not found.';

    case 405:
      return 'The requested operation is not supported.';

    case 409:
      return 'An employee with this email may already exist.';

    case 500:
      return 'Server error. Please check the backend logs.';

    default:
      return `Request failed. HTTP status: ${error.status}`;
  }
}
