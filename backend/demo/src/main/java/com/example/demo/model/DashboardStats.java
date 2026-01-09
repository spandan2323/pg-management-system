package com.example.demo.model;

public class DashboardStats {

    private long totalTenants;
    private long occupiedBeds;
    private long availableBeds;
    private double monthlyRevenue;

    public DashboardStats(long totalTenants, long occupiedBeds, long availableBeds, double monthlyRevenue) {
        this.totalTenants = totalTenants;
        this.occupiedBeds = occupiedBeds;
        this.availableBeds = availableBeds;
        this.monthlyRevenue = monthlyRevenue;
    }

    public long getTotalTenants() {
        return totalTenants;
    }

    public long getOccupiedBeds() {
        return occupiedBeds;
    }

    public long getAvailableBeds() {
        return availableBeds;
    }

    public double getMonthlyRevenue() {
        return monthlyRevenue;
    }
}
