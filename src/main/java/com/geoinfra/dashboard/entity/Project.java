
package com.geoinfra.dashboard.entity;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "projects")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long projectId;

    @NotBlank(message = "Project name is required")
    @Size(max = 150)
    @Column(nullable = false, length = 150)
    private String projectName;

    @NotBlank(message = "Location is required")
    @Size(max = 100)
    @Column(nullable = false, length = 100)
    private String location;

    @NotNull(message = "Total length is required")
    @DecimalMin(value = "0.01",
            message = "Total length must be greater than zero")
    @Digits(integer = 8, fraction = 2)
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal totalLength;

    @NotNull(message = "Completed length is required")
    @DecimalMin(value = "0.00",
            message = "Completed length cannot be negative")
    @Digits(integer = 8, fraction = 2)
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal completedLength = BigDecimal.ZERO;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    // Default constructor
    public Project() {
    }

    // Set timestamps when project is created
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    // Update timestamp when project is modified
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Get project ID
    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    // Get and set project name
    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    // Get and set location
    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    // Get and set total length
    public BigDecimal getTotalLength() {
        return totalLength;
    }

    public void setTotalLength(BigDecimal totalLength) {
        this.totalLength = totalLength;
    }

    // Get and set completed length
    public BigDecimal getCompletedLength() {
        return completedLength;
    }

    public void setCompletedLength(BigDecimal completedLength) {
        this.completedLength = completedLength;
    }

    // Get pending pipeline length
    public BigDecimal getPendingLength() {

        if (totalLength == null || completedLength == null) {
            return BigDecimal.ZERO;
        }

        return totalLength.subtract(completedLength);
    }

    // Get completion percentage
    public BigDecimal getCompletionPercentage() {

        if (totalLength == null ||
                completedLength == null ||
                totalLength.compareTo(BigDecimal.ZERO) <= 0) {
            return BigDecimal.ZERO;
        }

        return completedLength
                .multiply(BigDecimal.valueOf(100))
                .divide(totalLength, 1, RoundingMode.HALF_UP);
    }

    // Calculate project status automatically
    public String getStatus() {

        if (completedLength == null ||
                completedLength.compareTo(BigDecimal.ZERO) == 0) {
            return "Not Started";
        }

        if (totalLength != null &&
                completedLength.compareTo(totalLength) == 0) {
            return "Completed";
        }

        return "In Progress";
    }

    // Get timestamps
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
