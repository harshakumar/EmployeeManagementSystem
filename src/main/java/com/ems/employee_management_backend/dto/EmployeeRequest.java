package com.ems.employee_management_backend.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record EmployeeRequest(
        @NotBlank(message="First name is required")
        @Size(max=100)
        String firstName,

        @NotBlank(message="Last name is required")
        @Size(max=100)
        String lastName,

        @NotBlank(message="Email is required")
        @Email(message="Invalid email format")
        @Size(max=150)
        String email,

        @Size(max=20)
        String phone,

        @NotBlank(message="Department is required")
        @Size(max=100)
        String department,

        @NotBlank(message="Job title is required")
        @Size(max=100)
        String jobTitle,

        @NotNull(message="Joining date is required")
        @PastOrPresent(message="Joining date cannot be in the future")
        LocalDate joiningDate


        ) {
}
