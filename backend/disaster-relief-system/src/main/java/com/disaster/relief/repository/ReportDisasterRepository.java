// ReportDisasterRepository.java
package com.disaster.relief.repository;

import com.disaster.relief.model.ReportDisaster;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReportDisasterRepository extends JpaRepository<ReportDisaster, Long> {}