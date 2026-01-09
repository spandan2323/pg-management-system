package com.example.demo.controller;

import com.example.demo.model.Tenant;
import com.example.demo.repository.TenantRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tenants")
@CrossOrigin(origins = "http://localhost:3000")
public class TenantController {

    private final TenantRepository tenantRepository;

    public TenantController(TenantRepository tenantRepository) {
        this.tenantRepository = tenantRepository;
    }

    // GET all
    @GetMapping
    public List<Tenant> getAllTenants() {
        return tenantRepository.findAll();
    }

    // CREATE
    @PostMapping
    public Tenant createTenant(@RequestBody Tenant tenant) {
        return tenantRepository.save(tenant);
    }

    // UPDATE
    @PutMapping("/{id}")
    public Tenant updateTenant(
            @PathVariable Long id,
            @RequestBody Tenant updatedTenant
    ) {
        Tenant tenant = tenantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tenant not found"));

        tenant.setName(updatedTenant.getName());
        tenant.setPhone(updatedTenant.getPhone());
        tenant.setParentPhone(updatedTenant.getParentPhone());
        tenant.setAddress(updatedTenant.getAddress());
        tenant.setAadhaar(updatedTenant.getAadhaar());
        tenant.setCollege(updatedTenant.getCollege());
        tenant.setRoomNumber(updatedTenant.getRoomNumber());
        tenant.setRent(updatedTenant.getRent());

        return tenantRepository.save(tenant);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public void deleteTenant(@PathVariable Long id) {
        tenantRepository.deleteById(id);
    }
}
