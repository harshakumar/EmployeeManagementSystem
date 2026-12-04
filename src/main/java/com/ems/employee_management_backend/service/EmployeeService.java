package com.ems.employee_management_backend.service;

import com.ems.employee_management_backend.dto.EmployeeRequest;
import com.ems.employee_management_backend.dto.EmployeeResponse;
import com.ems.employee_management_backend.entity.Employee;
import com.ems.employee_management_backend.exception.DuplicateResourceException;
import com.ems.employee_management_backend.exception.ResourceNotFoundException;
import com.ems.employee_management_backend.repository.EmployeeRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }

    // CREATE
    public EmployeeResponse create(EmployeeRequest request) {

        if (repository.existsByEmail(request.email())) {
            throw new DuplicateResourceException(
                    "Employee email already exists"
            );
        }

        Employee employee = new Employee(
                request.firstName(),
                request.lastName(),
                request.email(),
                request.phone(),
                request.department(),
                request.jobTitle(),
                request.joiningDate()
        );

        Employee savedEmployee = repository.save(employee);

        return toResponse(savedEmployee);
    }

    // READ ALL
    @Transactional(readOnly = true)
    public List<EmployeeResponse> getAll() {

        return repository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // READ BY ID
    @Transactional(readOnly = true)
    public EmployeeResponse getById(Long id) {

        Employee employee = findEmployee(id);

        return toResponse(employee);
    }

    // UPDATE
    public EmployeeResponse update(
            Long id,
            EmployeeRequest request
    ) {

        Employee employee = findEmployee(id);

        repository.findByEmail(request.email())
                .ifPresent(existing -> {
                    if (!existing.getId().equals(id)) {
                        throw new DuplicateResourceException(
                                "Employee email already exists"
                        );
                    }
                });

        employee.setFirstName(request.firstName());
        employee.setLastName(request.lastName());
        employee.setEmail(request.email());
        employee.setPhone(request.phone());
        employee.setDepartment(request.department());
        employee.setJobTitle(request.jobTitle());
        employee.setJoiningDate(request.joiningDate());

        Employee updatedEmployee = repository.save(employee);

        return toResponse(updatedEmployee);
    }

    // DELETE
    public void delete(Long id) {

        Employee employee = findEmployee(id);

        repository.delete(employee);
    }

    // HELPER: FIND EMPLOYEE
    private Employee findEmployee(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Employee not found with ID: " + id
                        )
                );
    }

    // HELPER: ENTITY TO DTO
    private EmployeeResponse toResponse(Employee employee) {

        return new EmployeeResponse(
                employee.getId(),
                employee.getFirstName(),
                employee.getLastName(),
                employee.getEmail(),
                employee.getPhone(),
                employee.getDepartment(),
                employee.getJobTitle(),
                employee.getJoiningDate()
        );
    }
}
