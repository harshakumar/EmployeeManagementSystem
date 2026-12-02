package com.ems.employee_management_backend.controller;

import com.ems.employee_management_backend.service.EmployeeService;
import com.ems.employee_management_backend.dto.EmployeeRequest;
import com.ems.employee_management_backend.dto.EmployeeResponse;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import java.util.List;
import jdk.jfr.Enabled;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
    private final EmployeeService service;

    public EmployeeController(EmployeeService service){
        this.service = service;
    }

    // POST /api/employees


    @PostMapping
    public ResponseEntity<EmployeeResponse> create(
            @Valid @RequestBody EmployeeRequest request
    ){
        EmployeeResponse employee = service.create(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(employee);
    }

    // GET /api/employees

    @GetMapping
    public ResponseEntity<List<EmployeeResponse>> getAll(){
        return ResponseEntity.ok(service.getAll());
    }

    // GET /api/employees/{id}
    @GetMapping("/{id}")
    public ResponseEntity<EmployeeResponse> getById(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeRequest request
    ){
        return ResponseEntity.ok(service.update(id, request));
    }

    // PUT /api/employees/{id}
    @PutMapping("/{id}")
    public ResponseEntity<EmployeeResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeRequest request
    ) {
        return ResponseEntity.ok(service.update(id, request));
    }
    // DELETE /api/employees/{id}

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable Long id
    ){
        service.delete(id);

        return ResponseEntity.noContent().build();
    }

}
