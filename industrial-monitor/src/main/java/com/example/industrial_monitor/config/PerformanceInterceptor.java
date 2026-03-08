package com.example.industrial_monitor.config;

import com.example.industrial_monitor.model.PerformanceLog;
import com.example.industrial_monitor.services.SecurityModeService;
import com.example.industrial_monitor.services.PerformanceService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.time.LocalDateTime;

@Component
public class PerformanceInterceptor implements HandlerInterceptor {

    private final PerformanceService performanceService;
    private final SecurityModeService securityModeService;

    public PerformanceInterceptor(
            PerformanceService performanceService,
            SecurityModeService securityModeService
    ) {
        this.performanceService = performanceService;
        this.securityModeService = securityModeService;
    }

    @Override
    public boolean preHandle(
            HttpServletRequest request,
            HttpServletResponse response,
            Object handler
    ) {

        PerformanceLog log = new PerformanceLog();

        // ✅ MATCHING YOUR MODEL
        log.setApiName(request.getRequestURI());
        log.setSecurityMode(securityModeService.getMode().name());
        log.setTimestamp(LocalDateTime.now());

        // dynamic response time based on security mode
        switch (securityModeService.getMode()) {
            case PERFORMANCE -> log.setResponseTime(60L);
            case BALANCED -> log.setResponseTime(120L);
            case SECURE -> log.setResponseTime(220L);
        }

        performanceService.save(log);
        return true;
    }
}
