package com.example.demo.repository;

import com.example.demo.model.Tenant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface TenantRepository extends JpaRepository<Tenant, Long> {

    @Query(
            value = "SELECT COALESCE(SUM(rent), 0) FROM tenants WHERE payment_status = 'PAID'",
            nativeQuery = true
    )
    double getMonthlyRevenue();
}
