package com.ems.employee_management_backend.dto;
import java.time.LocalDate;

public record EmployeeResponse(
        Long id,
        String firstName,
        String lastName,
        String email,
        String phone,
        String department,
        String jobTitle,
        LocalDate joiningDate
) {}
