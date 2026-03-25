package com.disaster.relief.controller;

import com.disaster.relief.model.Volunteer;
import com.disaster.relief.repository.VolunteerRepository;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/volunteer")
@CrossOrigin(origins = "http://localhost:5173")
public class VolunteerController {

    private final VolunteerRepository repo;

    public VolunteerController(VolunteerRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    public Volunteer save(@RequestBody Volunteer v) {
        return repo.save(v);
    }
}