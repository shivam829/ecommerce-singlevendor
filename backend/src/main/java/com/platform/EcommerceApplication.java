package com.platform;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class EcommerceApplication {
    
    public static void main(String[] args) {
        SpringApplication.run(EcommerceApplication.class, args);
        System.out.println("\n=========================================");
        System.out.println("🚀 E-Commerce Platform Backend Started!");
        System.out.println("📡 API running at: http://localhost:8080");
        System.out.println("=========================================\n");
    }
}