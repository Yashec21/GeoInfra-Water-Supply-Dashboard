
package com.geoinfra.dashboard.service;

import com.geoinfra.dashboard.dto.DashboardSummary;
import com.geoinfra.dashboard.entity.Project;
import com.geoinfra.dashboard.repository.ProjectRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    // 1. Get all projects
    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    // 2. Get project by ID
    public Project getProjectById(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Project not found with ID: " + id
                ));
    }

    // 3. Add new project
    public Project addProject(Project project) {
        validateProject(project);

        project.setProjectName(project.getProjectName().trim());
        project.setLocation(project.getLocation().trim());

        return projectRepository.save(project);
    }

    // 4. Update project
    public Project updateProject(Long id, Project updatedProject) {

        Project existingProject = getProjectById(id);

        validateProject(updatedProject);

        existingProject.setProjectName(
                updatedProject.getProjectName().trim());

        existingProject.setLocation(
                updatedProject.getLocation().trim());

        existingProject.setTotalLength(
                updatedProject.getTotalLength());

        existingProject.setCompletedLength(
                updatedProject.getCompletedLength());

        return projectRepository.save(existingProject);
    }

    // 5. Delete project
    public void deleteProject(Long id) {
        Project project = getProjectById(id);
        projectRepository.delete(project);
    }

    // 6. Validate project
    private void validateProject(Project project) {

        if (project == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Project data is required");
        }

        if (project.getProjectName() == null ||
                project.getProjectName().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Project name is required");
        }

        if (project.getLocation() == null ||
                project.getLocation().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Location is required");
        }

        if (project.getTotalLength() == null ||
                project.getTotalLength().compareTo(BigDecimal.ZERO) <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Total length must be greater than zero");
        }

        if (project.getCompletedLength() == null ||
                project.getCompletedLength().compareTo(BigDecimal.ZERO) < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Completed length cannot be negative");
        }

        if (project.getCompletedLength()
                .compareTo(project.getTotalLength()) > 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Completed length cannot exceed total length");
        }
    }

    // 7. Filter projects by status
    public List<Project> getProjectsByStatus(String status) {

        if (status == null || status.isBlank() ||
                status.equalsIgnoreCase("All")) {
            return getAllProjects();
        }

        if (!status.equalsIgnoreCase("Not Started") &&
                !status.equalsIgnoreCase("In Progress") &&
                !status.equalsIgnoreCase("Completed")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid project status");
        }

        return projectRepository.findAll()
                .stream()
                .filter(project ->
                        project.getStatus().equalsIgnoreCase(status.trim()))
                .collect(Collectors.toList());
    }

    // 8. Dashboard summary
    public DashboardSummary getDashboardSummary() {

        List<Project> projects = projectRepository.findAll();

        BigDecimal totalLength = BigDecimal.ZERO;
        BigDecimal completedLength = BigDecimal.ZERO;

        long notStarted = 0;
        long inProgress = 0;
        long completed = 0;

        for (Project project : projects) {

            totalLength = totalLength.add(project.getTotalLength());

            completedLength = completedLength.add(
                    project.getCompletedLength());

            switch (project.getStatus()) {
                case "Not Started":
                    notStarted++;
                    break;

                case "In Progress":
                    inProgress++;
                    break;

                case "Completed":
                    completed++;
                    break;
            }
        }

        BigDecimal pendingLength =
                totalLength.subtract(completedLength);

        BigDecimal overallCompletion = BigDecimal.ZERO;

        if (totalLength.compareTo(BigDecimal.ZERO) > 0) {
            overallCompletion = completedLength
                    .multiply(BigDecimal.valueOf(100))
                    .divide(totalLength, 1, RoundingMode.HALF_UP);
        }

        return new DashboardSummary(
                projects.size(),
                totalLength,
                completedLength,
                pendingLength,
                overallCompletion,
                notStarted,
                inProgress,
                completed
        );
    }
}
