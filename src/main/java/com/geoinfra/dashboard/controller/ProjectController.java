
package com.geoinfra.dashboard.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.geoinfra.dashboard.dto.DashboardSummary;
import com.geoinfra.dashboard.entity.Project;
import com.geoinfra.dashboard.service.ProjectService;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5174"
})
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    // Get all projects
    @GetMapping
    public List<Project> getAllProjects() {
        return projectService.getAllProjects();
    }

    // Get dashboard summary
    @GetMapping("/summary")
    public DashboardSummary getDashboardSummary() {
        return projectService.getDashboardSummary();
    }

    // Filter projects by status
    @GetMapping("/filter")
    public List<Project> getProjectsByStatus(
            @RequestParam(defaultValue = "All") String status) {
        return projectService.getProjectsByStatus(status);
    }

    // Get project by ID
    @GetMapping("/{id}")
    public Project getProjectById(@PathVariable Long id) {
        return projectService.getProjectById(id);
    }

    // Add project
    @PostMapping
    public ResponseEntity<Project> addProject(
            @RequestBody Project project) {
        Project savedProject = projectService.addProject(project);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedProject);
    }

    // Update project
    @PutMapping("/{id}")
    public Project updateProject(
            @PathVariable Long id,
            @RequestBody Project project) {
        return projectService.updateProject(id, project);
    }

    // Delete project
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        projectService.deleteProject(id);
        return ResponseEntity.noContent().build();
    }
}
