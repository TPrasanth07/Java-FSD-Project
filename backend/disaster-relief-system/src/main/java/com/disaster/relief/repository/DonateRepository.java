// DonateRepository.java
package com.disaster.relief.repository;

import com.disaster.relief.model.Donate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DonateRepository extends JpaRepository<Donate, Long> {}