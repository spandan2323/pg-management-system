package com.example.demo.controller;

import com.example.demo.model.DashboardStats;
import com.example.demo.repository.TenantRepository;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:3000")
public class DashboardController {

    private final TenantRepository tenantRepository;

    public DashboardController(TenantRepository tenantRepository) {
        this.tenantRepository = tenantRepository;
    }

    @GetMapping("/stats")
    public DashboardStats getDashboardStats() {

        long totalTenants = tenantRepository.count();
        double monthlyRevenue = tenantRepository.getMonthlyRevenue();

        // Since pie chart is removed, we don't care about beds now
        return new DashboardStats(
                totalTenants,
                0,
                0,
                monthlyRevenue
        );
    }
}
