package com.disaster.relief.controller;

import com.disaster.relief.model.Contact;
import com.disaster.relief.repository.ContactRepository;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:5173")
public class ContactController {

    private final ContactRepository repo;

    public ContactController(ContactRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    public Contact save(@RequestBody Contact c) {
        return repo.save(c);
    }
}