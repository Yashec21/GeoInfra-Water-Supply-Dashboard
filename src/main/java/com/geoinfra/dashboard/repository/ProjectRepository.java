
package com.geoinfra.dashboard.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.geoinfra.dashboard.entity.Project;

public interface ProjectRepository
        extends JpaRepository<Project, Long> {

}

