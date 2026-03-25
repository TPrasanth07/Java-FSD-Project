// ContactRepository.java
package com.disaster.relief.repository;

import com.disaster.relief.model.Contact;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContactRepository extends JpaRepository<Contact, Long> {}