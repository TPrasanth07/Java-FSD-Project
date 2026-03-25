// VolunteerRepository.java
package com.disaster.relief.repository;

import com.disaster.relief.model.Volunteer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VolunteerRepository extends JpaRepository<Volunteer, Long> {}