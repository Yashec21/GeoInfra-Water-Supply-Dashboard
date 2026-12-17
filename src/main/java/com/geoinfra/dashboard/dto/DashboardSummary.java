
package com.geoinfra.dashboard.dto;

import java.math.BigDecimal;

public class DashboardSummary {

    private long totalProjects;

    private BigDecimal totalLength;

    private BigDecimal completedLength;

    private BigDecimal pendingLength;

    private BigDecimal overallCompletion;

    private long notStarted;

    private long inProgress;

    private long completed;

    public DashboardSummary(
            long totalProjects,
            BigDecimal totalLength,
            BigDecimal completedLength,
            BigDecimal pendingLength,
            BigDecimal overallCompletion,
            long notStarted,
            long inProgress,
            long completed) {

        this.totalProjects = totalProjects;
        this.totalLength = totalLength;
        this.completedLength = completedLength;
        this.pendingLength = pendingLength;
        this.overallCompletion = overallCompletion;
        this.notStarted = notStarted;
        this.inProgress = inProgress;
        this.completed = completed;
    }

    public long getTotalProjects() {
        return totalProjects;
    }

    public BigDecimal getTotalLength() {
        return totalLength;
    }

    public BigDecimal getCompletedLength() {
        return completedLength;
    }

    public BigDecimal getPendingLength() {
        return pendingLength;
    }

    public BigDecimal getOverallCompletion() {
        return overallCompletion;
    }

    public long getNotStarted() {
        return notStarted;
    }

    public long getInProgress() {
        return inProgress;
    }

    public long getCompleted() {
        return completed;
    }
}
